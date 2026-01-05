import React, { useEffect, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PlusCircleOutlined } from '@ant-design/icons';
import { Button, Space, Skeleton, Empty, Tooltip } from 'antd';

import defaultApi from 'redux/api/defaultApi';
import { capitalize, camelize } from 'services/features';
import { NotFound } from 'pages/Errors';

import EntityTable from './table';
import EntityListConfig from './config';

const EntityList = ({ t }) => {
  const location = useLocation();
  const searchValue = useSelector(state => state.searchReducer.searchValue);

  const { entity, Entity, entityConfig } = useMemo(() => {
    const segments = location.pathname.split('/').filter(Boolean);
    const entity = camelize(segments[segments.length - 1] || '');
    const Entity = capitalize(entity);
    const entityConfig = EntityListConfig[entity];

    return { entity, Entity, entityConfig };
  }, [location.pathname]);

  if (!entityConfig) return <NotFound />;

  const [getEntityData, entityData] = defaultApi[`useLazyGet${Entity}Query`]();
  const { currentData = [], isLoading } = entityData;

  useEffect(() => {
    getEntityData();
  }, [entity]);

  const search = searchValue?.toLowerCase() || '';

  const filteredData = useMemo(() => {
    if (!currentData.length || !entityConfig.search?.length) return [];

    return currentData.filter(item =>
      entityConfig.search.some(field =>
        String(item[field]).toLowerCase().includes(search)
      )
    );
  }, [currentData, entityConfig.search, search]);

  const showEmpty = !isLoading && filteredData.length === 0;

  return (
    <>
      <Space align="center">
        <h1>{t(`menu.${entity}`)}</h1>

        <Link to={`/${entity}/create`}>
          <Tooltip placement="right" title={t('add.entity')}>
            <Button
              type="link"
              size="large"
              shape="circle"
              icon={<PlusCircleOutlined />}
            />
          </Tooltip>
        </Link>
      </Space>

      <Skeleton active size="large" loading={isLoading}>
        {showEmpty ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          <EntityTable
            t={t}
            entity={entity}
            fields={entityConfig.fields}
            data={filteredData}
          />
        )}
      </Skeleton>
    </>
  );
};

export default EntityList;
