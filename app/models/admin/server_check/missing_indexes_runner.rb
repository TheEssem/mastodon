# frozen_string_literal: true

class Admin::ServerCheck::MissingIndexesRunner
  include Admin::ServerCheck::Runner

  def authorized?(user)
    user.can?(:view_devops)
  end

  def run
    if missing_indexes.any?
      pending(data: { missing_indexes:, missing_indexes_str: missing_indexes.join(', ') })
    else
      ok
    end
  end

  private

  def missing_indexes
    @missing_indexes ||= begin
      expected_indexes_by_table.flat_map do |table, indexes|
        expected_indexes = indexes.map(&:name)
        expected_indexes - existing_indexes_for(table)
      end
    end
  end

  def expected_indexes_by_table
    schema_rb = Rails.root.join('db', 'schema.rb').read
    schema_parser = Admin::Db::SchemaParser.new(schema_rb)
    schema_parser.indexes_by_table
  end

  def existing_indexes_for(table)
    ActiveRecord::Base.connection.indexes(table).map(&:name)
  end
end
