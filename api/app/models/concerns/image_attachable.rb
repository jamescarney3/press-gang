# frozen_string_literal: true

module ImageAttachable
  extend ActiveSupport::Concern

  CONTENT_TYPES = %w[image/jpeg image/png image/gif image/webp].freeze
  MAX_FILE_SIZE = 10.megabytes

  class_methods do
    def image_attachment(name)
      has_one_attached(name)
      validate { validate_image_attachment(name) }
    end
  end

  private

  def validate_image_attachment(name)
    attachment = public_send(name)
    return unless attachment.attached?

    content_type = attachment.blob.content_type
    errors.add(name, 'must be a JPEG, PNG, GIF, or WebP image') unless CONTENT_TYPES.include?(content_type)
    errors.add(name, 'must be 10 MB or smaller') if attachment.blob.byte_size > MAX_FILE_SIZE
  end
end
