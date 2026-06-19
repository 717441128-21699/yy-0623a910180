import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import classNames from 'classnames';
import styles from './index.module.scss';
import { useApp } from '@/store';
import { WorkStatus } from '@/types';
import { getStatusPriority } from '@/utils';
import WorkCard from '@/components/WorkCard';
import SectionTitle from '@/components/SectionTitle';

const FILTER_OPTIONS: { key: WorkStatus | 'all'; label: string }[] = [
  { key: 'all', label: '全部' },
  { key: 'reviewing', label: '验收中' },
  { key: 'submitted', label: '已提交' },
  { key: 'in_progress', label: '制作中' },
  { key: 'pending', label: '待接单' },
  { key: 'rejected', label: '需返修' },
  { key: 'completed', label: '已完成' }
];

const WorkspacePage: React.FC = () => {
  const { currentUser, works, toggleRole } = useApp();
  const [activeFilter, setActiveFilter] = useState<WorkStatus | 'all'>('all');

  const filteredWorks = useMemo(() => {
    const list = activeFilter === 'all'
      ? works
      : works.filter(w => w.status === activeFilter);
    return [...list].sort((a, b) => getStatusPriority(a.status) - getStatusPriority(b.status));
  }, [works, activeFilter]);

  const stats = useMemo(() => {
    const isEditor = currentUser.role === 'editor';
    return {
      total: works.length,
      reviewing: works.filter(w => w.status === 'reviewing' || w.status === 'submitted').length,
      inProgress: works.filter(w => w.status === 'in_progress' || w.status === 'pending').length,
      completed: works.filter(w => w.status === 'completed').length
    };
  }, [works]);

  const handleCreate = () => {
    Taro.navigateTo({ url: '/pages/create/index' });
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <View className={styles.greeting}>
          <View className={styles.userInfo}>
            <Image className={styles.avatar} src={currentUser.avatar} mode="aspectFill" />
            <View className={styles.userText}>
              <Text className={styles.userName}>你好，{currentUser.name}</Text>
              <Text className={styles.userRole} onClick={toggleRole}>
                {currentUser.role === 'editor' ? '编辑' : '外包团队'}（点击切换）
              </Text>
            </View>
          </View>
        </View>

        <View className={styles.statsGrid}>
          <View className={styles.statCard}>
            <Text className={styles.statNum}>{stats.total}</Text>
            <Text className={styles.statLabel}>总任务</Text>
          </View>
          <View className={styles.statCard}>
            <Text className={styles.statNum} style={{ color: '#722ED1' }}>{stats.reviewing}</Text>
            <Text className={styles.statLabel}>待验收</Text>
          </View>
          <View className={styles.statCard}>
            <Text className={styles.statNum} style={{ color: '#165DFF' }}>{stats.inProgress}</Text>
            <Text className={styles.statLabel}>进行中</Text>
          </View>
          <View className={styles.statCard}>
            <Text className={styles.statNum} style={{ color: '#00B42A' }}>{stats.completed}</Text>
            <Text className={styles.statLabel}>已完成</Text>
          </View>
        </View>
      </View>

      <SectionTitle title="任务列表" extra={`共 ${filteredWorks.length} 个`} />

      <ScrollView className={styles.filterTabs} scrollX>
        {FILTER_OPTIONS.map(opt => (
          <View
            key={opt.key}
            className={classNames(styles.filterTab, {
              [styles.filterTabActive]: activeFilter === opt.key
            })}
            onClick={() => setActiveFilter(opt.key)}
          >
            <Text>{opt.label}</Text>
          </View>
        ))}
      </ScrollView>

      <View className={styles.listWrap}>
        {filteredWorks.length > 0 ? (
          filteredWorks.map(work => (
            <WorkCard key={work.id} work={work} />
          ))
        ) : (
          <View className={styles.emptyState}>暂无任务</View>
        )}
      </View>

      {currentUser.role === 'editor' && (
        <View className={styles.createFab} onClick={handleCreate}>
          <Text>+</Text>
        </View>
      )}
    </ScrollView>
  );
};

export default WorkspacePage;
