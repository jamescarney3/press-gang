# frozen_string_literal: true

module Api
  module V1
    class RecruitersController < Api::V1::ApplicationController
      include ImageAttachmentResponse

      def index
        @recruiters = policy_scope Recruiter.all
        @recruiters = @recruiters.includes(fk_associations).where(fk_filters) if fk_filter_params.present?
        @recruiters = @recruiters.search_by_prompt_and_answer(search_param) if search_param.present?

        render :index
      end

      def create
        @recruiter = Recruiter.new(recruiter_params)
        authorize @recruiter
        save_recruiter!
        render :show
      end

      def show
        @recruiter = Recruiter.find(params[:id])

        authorize @recruiter

        render :show
      end

      def update
        @recruiter = Recruiter.find(params[:id])
        authorize @recruiter

        Recruiter.transaction do
          @recruiter.assign_attributes(recruiter_params)

          if avatar_upload_params[:avatar_upload_id].present?
            pending_upload = PendingUpload.claim!(avatar_upload_params[:avatar_upload_id], user: Current.user)
            @recruiter.avatar.attach(pending_upload.file.blob)
            pending_upload.destroy!
          end

          @recruiter.save!
        end

        render :show
      end

      def avatar
        recruiter = Recruiter.find(params[:id])
        authorize recruiter
        return head :not_found unless recruiter.avatar.attached?

        send_image_attachment(recruiter.avatar)
      end

      private

      ##### UTILS #####

      def save_recruiter!
        Recruiter.transaction do
          upload_id = avatar_upload_params[:avatar_upload_id]
          if upload_id.present?
            pending_upload = PendingUpload.claim!(upload_id, user: Current.user)
            @recruiter.avatar.attach(pending_upload.file.blob)
            pending_upload.destroy!
          end

          @recruiter.save!
        end
      end

      ##### PARAMS #####

      # POST, PUT, PATCH
      def recruiter_params
        params.require(:recruiter).permit(
          :email_address, :first_name, :last_name, :linked_in_url, :phone_number
        )
      end

      def avatar_upload_params
        params.require(:recruiter).permit(:avatar_upload_id)
      end

      # GET
      def filter_params
        params.slice(:job_application_id).permit(:job_application_id)
      end

      # GET
      def search_param
        params.slice(:search).permit(:search)[:search]
      end

      # TODO: fk_* methods seem to be asking to be put into a reusable concern somewhere, which
      # may not necessarily be at the controller layer even though this was the easiest place to
      # think through the initial logic. figure out where that is and implement...
      def fk_filter_params
        params.slice(:job_application_id).permit(:job_application_id)
      end

      def fk_associations
        fk_filter_params.keys.map { |k| (k.delete_suffix '_id').pluralize }
      end

      def fk_filters
        ActionController::Parameters.new.tap do |p|
          fk_filter_params.each do |k, v|
            association = (k.delete_suffix '_id').pluralize
            p[association] = { id: v }
          end
        end.permit!
      end
    end
  end
end
