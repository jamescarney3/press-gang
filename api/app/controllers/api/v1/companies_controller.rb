# frozen_string_literal: true

module Api
  module V1
    class CompaniesController < Api::V1::ApplicationController
      include ImageAttachmentResponse

      def index
        @companies = policy_scope Company.all
        render json: @companies.as_json(methods: [:logo_url])
      end

      def logo
        company = Company.find(params[:id])
        authorize company
        return head :not_found unless company.logo.attached?

        send_image_attachment(company.logo)
      end
    end
  end
end
