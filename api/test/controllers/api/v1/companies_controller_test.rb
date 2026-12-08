# frozen_string_literal: true

require 'test_helper'

module Api
  module V1
    class CompaniesControllerTest < ActionDispatch::IntegrationTest
      test 'should get index' do
        sign_in_main_user
        get api_v1_companies_url
        assert_response :success
      end

      test 'should require authentication to get a company logo' do
        get "/api/v1/companies/#{companies(:foo_corp).id}/logo"

        assert_response :unauthorized
      end

      test 'should authorize a company logo when the user has a job application there' do
        sign_in_main_user
        get "/api/v1/companies/#{companies(:foo_corp).id}/logo"

        assert_response :not_found
      end
    end
  end
end
