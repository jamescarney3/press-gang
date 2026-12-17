# frozen_string_literal: true

FactoryBot.define do
  factory :question do
    association :user
    association :job_application

    after(:build) do |question|
      question.prompt ||= "generic question about work from #{question.job_application.company.name}"
      question.answer ||= "generic answer about work that makes a compelling argument to #{question.job_application.company.name}" \
                          "for hiring #{question.user.first_name}"
    end
  end
end
