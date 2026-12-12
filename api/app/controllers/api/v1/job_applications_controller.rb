# frozen_string_literal: true

module Api
  module V1
    class JobApplicationsController < Api::V1::ApplicationController
      def index
        @job_applications = policy_scope JobApplication.where(filter_params)
        render :index
      end

      def show
        @job_application = JobApplication.find(params[:id])

        authorize @job_application

        render json: @job_application.as_json(include: {
                                                company: { only: %i[name website_url id], methods: [:logo_url] },
                                                comments: { only: %i[id text created_at], methods: [:created_at_ymd] },
                                                recruiter: { only: %i[first_name last_name], methods: [:avatar_url] },
                                                questions: { only: %i[id prompt answer created_at],
                                                             methods: [:created_at_ymd] }
                                              }, methods: [:applied_date])
      end

      def create
        @job_application = JobApplication.new(job_application_params)
        @job_application.user = Current.user
        authorize @job_application
        authorize @job_application.company
        save_job_application!
        render :create
      end

      def update
        @job_application = JobApplication.find(params[:id])
        authorize @job_application
        save_job_application!
        render :update
      end

      private

      ##### UTILS #####
      def save_job_application!
        JobApplication.transaction do
          @job_application.assign_attributes(job_application_params)

          company_logo_upload_id = logo_upload_params.dig(:company_attributes, :logo_upload_id)
          if company_logo_upload_id.present?
            pending_upload = PendingUpload.claim!(company_logo_upload_id, user: Current.user)
            @job_application.company.logo.attach(pending_upload.file.blob)
            pending_upload.destroy!
          end

          @job_application.save!
        end
      end

      ##### PARAMS #####

      def job_application_params
        params.require(:job_application).permit(:role_title, :listing_url, :status, :recruiter_id,
                                                company_attributes: %i[name website_url])
      end

      def logo_upload_params
        params.require(:job_application)
              .permit(company_attributes: [:logo_upload_id])
      end

      def filter_params
        params.slice(:status)
      end
    end
  end
end
