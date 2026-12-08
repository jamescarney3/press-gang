# frozen_string_literal: true

require 'test_helper'
require 'uri'

require 'test_helpers/attachment_upload_test_helper'

module Api
  module V1
    class RecruitersControllerTest < ActionDispatch::IntegrationTest
      include AttachmentUploadTestHelper

      BASE_RECRUITER_PARAMS = {
        recruiter: {
          firstName: 'Honk',
          lastName: 'Zonkerbonk',
          emailAddress: 'honk.zonkerberg@gmail.com',
          linkedInUrl: 'http://tinyurl.com/123456',
          phoneNumber: '1-(234)-456-7890'
        }
      }.freeze

      test 'should get index' do
        test_recruiter = Recruiter.create(first_name: 'Bartleby')
        sign_in_main_user
        get api_v1_recruiters_url

        assert_response :success
        assert_includes response.parsed_body.pluck('id'), test_recruiter.id
      end

      test 'should get show' do
        test_recruiter = Recruiter.first
        sign_in_main_user
        get api_v1_recruiter_url(id: test_recruiter.id)

        assert_response :success
        assert_equal response.parsed_body['id'], test_recruiter.id
      end

      test 'should create recruiter on post' do
        sign_in_main_user
        post api_v1_recruiters_url, params: BASE_RECRUITER_PARAMS.deep_dup, as: :json

        assert_response :success
        assert_equal response.parsed_body['firstName'], 'Honk'
        assert Recruiter.find_by(first_name: 'Honk', last_name: 'Zonkerbonk').present?
      end

      test 'should create recruiter and attach an avatar' do
        sign_in_main_user
        params = BASE_RECRUITER_PARAMS.deep_dup
        params[:recruiter][:avatarUploadId] = upload_test_attachment
        post api_v1_recruiters_url, params: params, as: :json

        assert_response :success
      end
    end
  end
end
