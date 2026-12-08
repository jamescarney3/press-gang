# frozen_string_literal: true

namespace :uploads do
  desc 'Purge expired pending uploads'
  task purge_expired: :environment do
    PendingUpload.purge_expired!
  end
end
