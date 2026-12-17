# frozen_string_literal: true

# Development-only sample data. The code here should be idempotent so it can be run at any time.

if Rails.env.development?
  users = [
    FactoryBot.find_or_create_by(:user, find_by: { email_address: 'ned.ludd@gmail.com' }, password: 'ned$pass',
                                        first_name: 'Ned', last_name: 'Ludd'),
    FactoryBot.find_or_create_by(:user, find_by: { email_address: 'artemis.cat@gmail.com' }, password: 'cat_stick!',
                                        first_name: 'Artemis', last_name: 'Cat'),
    FactoryBot.find_or_create_by(:user, find_by: { email_address: 'freyja.cat@gmail.com' }, password: 'crunchies$$$',
                                        first_name: 'Freyja', last_name: 'Cat')
  ]

  users.each do |user|
    30.times do
      job_application = FactoryBot.find_or_create_by(:job_application,
                                                     find_by: { user:, company: FactoryBot.create(:company) })

      commentable = job_application
      FactoryBot.find_or_create_by(:comment, find_by: { user:, commentable: })

      FactoryBot.find_or_create_by(:question, find_by: { user:, job_application: })
    end

    3.times do
      if Recruiter.count < 3
        recruiter = FactoryBot.create(:recruiter)
        user.job_applications.sample(2).each { |a| a.update(recruiter:) }
      end
    end
  end
end
