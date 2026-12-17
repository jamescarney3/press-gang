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
]

FactoryBot.define do
  factory :job_application do
    association :user
    association :company
    role_title { SEED_ROLE_TITLES.delete(SEED_ROLE_TITLES.sample) || Faker::Job.title }
    listing_url { "#{company.website_url}/jobs/#{role_title.gsub(/\s+/, '')}" }
  end
end
