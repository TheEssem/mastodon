# frozen_string_literal: true

require 'rails_helper'

RSpec.describe Admin::ServerCheck::MissingIndexesRunner do
  subject(:runner) { described_class.new }

  let(:user) { Fabricate(:user) }
  let(:schema_parser) do
    instance_double(Admin::Db::SchemaParser, indexes_by_table: index_info)
  end
  let(:index_info) do
    {
      'users' => [instance_double(Admin::Db::SchemaParser::Index, name: 'index_users_on_profile_id')],
      'posts' => [instance_double(Admin::Db::SchemaParser::Index, name: 'index_posts_on_user_id')],
    }
  end
  let(:posts_indexes) { [] }
  let(:users_indexes) { [] }

  before do
    allow(Admin::Db::SchemaParser).to receive(:new).and_return(schema_parser)
    allow(ActiveRecord::Base.connection).to receive(:indexes).with('posts').and_return(posts_indexes)
    allow(ActiveRecord::Base.connection).to receive(:indexes).with('users').and_return(users_indexes)
  end

  it_behaves_like 'a check runner available to devops users'

  describe '#run' do
    subject(:result) { runner.run }

    context 'when indexes are missing' do
      let(:posts_indexes) do
        [instance_double(ActiveRecord::ConnectionAdapters::IndexDefinition, name: 'index_posts_on_user_id')]
      end

      it { is_expected.to be_pending }

      it 'sets a list of missing indexes' do
        expect(result.data).to include(missing_indexes: %w(index_users_on_profile_id))
      end
    end

    context 'when all expected indexes are present' do
      let(:posts_indexes) do
        [instance_double(ActiveRecord::ConnectionAdapters::IndexDefinition, name: 'index_posts_on_user_id')]
      end
      let(:users_indexes) do
        [instance_double(ActiveRecord::ConnectionAdapters::IndexDefinition, name: 'index_users_on_profile_id')]
      end

      it { is_expected.to be_ok }
    end
  end
end
