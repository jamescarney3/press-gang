# frozen_string_literal: true

module ImageAttachmentResponse
  extend ActiveSupport::Concern

  private

  def send_image_attachment(attachment)
    blob = attachment.blob
    response.headers['Cache-Control'] = 'private, no-store'
    response.headers['X-Content-Type-Options'] = 'nosniff'
    send_data attachment.download,
              type: blob.content_type,
              disposition: 'inline',
              filename: blob.filename.to_s
  end
end
