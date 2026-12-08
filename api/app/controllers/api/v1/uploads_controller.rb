# frozen_string_literal: true

module Api
  module V1
    class UploadsController < Api::V1::ApplicationController
      def create
        file = params[:file]
        return unless valid_upload?(file)

        pending_upload = Current.user.pending_uploads.build(expires_at: PendingUpload::EXPIRATION_PERIOD.from_now)
        pending_upload.file.attach(file)

        return render json: { id: pending_upload.id }, status: :created if pending_upload.save

        render json: { errors: pending_upload.errors.full_messages }, status: :unprocessable_entity
      end

      private

      def valid_upload?(file)
        unless file.is_a?(ActionDispatch::Http::UploadedFile)
          render json: { error: 'A file is required' }, status: :unprocessable_entity
          return false
        end

        return true if valid_image_file?(file)

        render json: { error: 'File must be a JPEG, PNG, GIF, or WebP image no larger than 10 MB' },
               status: :unprocessable_entity
        false
      end

      def valid_image_file?(file)
        content_type = Marcel::MimeType.for(
          file.tempfile,
          name: file.original_filename,
          declared_type: file.content_type
        )
        file.tempfile.rewind

        ImageAttachable::CONTENT_TYPES.include?(content_type) && file.size <= ImageAttachable::MAX_FILE_SIZE
      end
    end
  end
end
