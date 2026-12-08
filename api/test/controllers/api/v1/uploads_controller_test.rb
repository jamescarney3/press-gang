# frozen_string_literal: true

require 'test_helper'
require 'tempfile'

require 'test_helpers/attachment_upload_test_helper'

module Api
  module V1
    class UploadsControllerTest < ActionDispatch::IntegrationTest
      include AttachmentUploadTestHelper

      test 'should require authentication to upload a file' do
        post api_v1_uploads_url

        assert_response :unauthorized
      end

      test 'should upload an image file' do
        sign_in_main_user
        upload_test_attachment

        assert_response :success
      end

      test 'should reject a file that is not an allowed image type' do
        sign_in_main_user
        Tempfile.create(['upload', '.txt']) do |file|
          file.write('not an image')
          file.rewind
          upload_attachment(Rack::Test::UploadedFile.new(file.path, 'text/plain'))
        end

        assert_response :unprocessable_entity
      end
    end
  end
end
