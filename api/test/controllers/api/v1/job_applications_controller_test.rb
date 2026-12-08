# frozen_string_literal: true

require 'test_helper'
require 'base64'
require 'tempfile'
require 'uri'

require 'test_helpers/attachment_upload_test_helper'

module Api
  module V1
    class JobApplicationsControllerTest < ActionDispatch::IntegrationTest
      include AttachmentUploadTestHelper

      BASE_JOB_APPLICATION_PARAMS = {
        jobApplication: {
          roleTitle: 'Software Engineer',
          listingUrl: 'https://example.com/jobs/software-engineer',
          companyAttributes: {
            name: 'Example Corp',
            websiteUrl: 'https://example.com'
          }
        }
      }.freeze

      test 'should get index' do
        sign_in_main_user
        get api_v1_job_applications_url

        assert_response :success
      end

      test 'should create job application' do
        sign_in_main_user
        post api_v1_job_applications_url, params: BASE_JOB_APPLICATION_PARAMS.deep_dup, as: :json

        assert_response :success
      end

      test 'should create job application and attach a company logo' do
        sign_in_main_user
        upload_id = upload_test_attachment
        params = BASE_JOB_APPLICATION_PARAMS.deep_dup
        params[:jobApplication][:companyAttributes][:logoUploadId] = upload_id
        post api_v1_job_applications_url, params: params, as: :json

        assert_response :success
      end

      test 'should update job application' do
        sign_in_main_user
        params = { job_application: { role_title: 'Senior Yak Shaver' } }
        patch api_v1_job_application_url(id: job_applications(:one).id), params: params

        assert_response :success
      end

      test 'should update job application and attach a company logo' do
        sign_in_main_user
        upload_id = upload_test_attachment
        params = { job_application: { company_attributes: { logo_upload_id: upload_id } } }
        patch api_v1_job_application_url(id: job_applications(:one).id), params: params, as: :json

        assert_response :success
      end
    end
  end
end
