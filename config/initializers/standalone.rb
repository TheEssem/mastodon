# frozen_string_literal: true

Rails.application.configure do
  config.x.standalone_build = ENV['STANDALONE_BUILD'] == 'true'
end
