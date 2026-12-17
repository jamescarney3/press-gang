# frozen_string_literal: true

SEED_ROLE_TITLES = [
  'Cruft Eliminator',
  'Yak Shaver',
  'Toil Reducer',
  'JSON Response Composer',
  'Regex Matcher',
  'Scrum Overlord',
  'Email Deleter',
  'Bike Shed Architect',
  'Holodeck Janitor',
  'Shade Servitor',
  'Astra Militarum Probator',
  'Guard Who Only Lies',
  'Guard Who Only Tells The Truth'
].freeze

FactoryBot.define do
  factory :job_application do
    transient do
      sequence(:current_role_title) { |n| SEED_ROLE_TITLES[n - 1] }
    end

    association :user
    association :company
    role_title { current_role_title || Faker::Job.title }
    listing_url { "#{company.website_url}/jobs/#{role_title.gsub(/\s+/, '')}" }
  end
end
