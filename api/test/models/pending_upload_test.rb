# frozen_string_literal: true

require 'test_helper'
require 'base64'
require 'stringio'

class PendingUploadTest < ActiveSupport::TestCase
  TEST_PNG = Base64.decode64(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l2cAAAAASUVORK5CYII='
  ).freeze

  test 'purges expired uploads and their stored blobs' do
    pending_upload = users(:main).pending_uploads.create!(expires_at: 1.hour.ago)
    pending_upload.file.attach(io: StringIO.new(TEST_PNG), filename: 'logo.png', content_type: 'image/png')
    blob_id = pending_upload.file.blob.id

    PendingUpload.purge_expired!

    assert_not PendingUpload.exists?(pending_upload.id)
    assert_not ActiveStorage::Blob.exists?(blob_id)
  end

  test 'only the uploading user can claim a pending upload' do
    pending_upload = users(:main).pending_uploads.create!(expires_at: 1.hour.from_now)
    pending_upload.file.attach(io: StringIO.new(TEST_PNG), filename: 'logo.png', content_type: 'image/png')

    assert_raises(ActiveRecord::RecordNotFound) do
      PendingUpload.claim!(pending_upload.id, user: users(:one))
    end
  ensure
    pending_upload&.file&.purge
  end
end
