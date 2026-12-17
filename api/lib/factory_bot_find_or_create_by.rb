# frozen_string_literal: true

module FactoryBot
  def self.find_or_create_by(factory_name, find_by:, **attributes)
    model = factories[factory_name].build_class
    record = model.find_by(find_by)

    if record
      record.update!(attributes) unless attributes.empty?
      record
    else
      create(factory_name, **find_by.merge(attributes))
    end
  end
end
