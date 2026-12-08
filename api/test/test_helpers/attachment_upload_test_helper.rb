# frozen_string_literal: true

module AttachmentUploadTestHelper
  TEST_PNG = Base64.decode64(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/l2cAAAAASUVORK5CYII='
  ).freeze

  def upload_attachment(file)
    post api_v1_uploads_url, params: { file: }
    response.parsed_body.fetch('id') if response.successful?
  end

  def upload_test_attachment
    Tempfile.create(['attachment', '.png']) do |attachment_file|
      attachment_file.binmode
      attachment_file.write(TEST_PNG)
      attachment_file.rewind
      upload_attachment(Rack::Test::UploadedFile.new(attachment_file.path, 'image/png'))
    end
  end
end
