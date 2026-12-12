# frozen_string_literal: true

module Api
  module V1
    class CompaniesController < Api::V1::ApplicationController
      include ImageAttachmentResponse

      def index
        @companies = policy_scope Company.all
        render json: @companies.as_json(methods: [:logo_url])
      end

      def update
        @company = Company.find(params[:id])
        authorize @company

        Company.transaction do
          @company.assign_attributes(company_params)

          if logo_upload_params[:logo_upload_id].present?
            pending_upload = PendingUpload.claim!(logo_upload_params[:logo_upload_id], user: Current.user)
            @company.logo.attach(pending_upload.file.blob)
            pending_upload.destroy!
          end

          @company.save!
        end

        render json: @company.as_json
      end

      def logo
        company = Company.find(params[:id])
        authorize company
        return head :not_found unless company.logo.attached?

        send_image_attachment(company.logo)
      end

      private

      def company_params
        params.require(:company).permit(:name, :website_url)
      end

      def logo_upload_params
        params.require(:company).permit(:logo_upload_id)
      end
    end
  end
end
