# frozen_string_literal: true

class PendingUpload < ApplicationRecord
  include ImageAttachable

  EXPIRATION_PERIOD = 24.hours

  belongs_to :user
  image_attachment :file

  scope :expired, -> { where(expires_at: ..Time.current) }

  def self.claim!(id, user:)
    pending_upload = user.pending_uploads.lock.find(id)
    raise ActiveRecord::RecordNotFound if pending_upload.expires_at <= Time.current
    raise ActiveRecord::RecordNotFound unless pending_upload.file.attached?

    pending_upload
  end

  def self.purge_expired!
    expired.in_batches(of: 100) do |batch|
      batch.pluck(:id).each do |id|
        transaction do
          pending_upload = lock.find_by(id:)
          next unless pending_upload && pending_upload.expires_at <= Time.current

          pending_upload.file.purge if pending_upload.file.attached?
          pending_upload.destroy!
        end
      end
    end
  end
end
