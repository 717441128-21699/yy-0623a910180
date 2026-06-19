import React, { useMemo } from 'react';
import { View, Text, ScrollView } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useApp } from '@/store';
import SectionTitle from '@/components/SectionTitle';
import WorkCard from '@/components/WorkCard';

const ReviewPage: React.FC = () => {
  const { works, currentUser } = useApp();

  const stats = useMemo(() => {
    const pendingReview = works.filter(w => w.status === 'submitted' || w.status === 'reviewing');
    const rejected = works.filter(w => w.status === 'rejected');
    return {
      pending: pendingReview.length,
      rejected: rejected.length,
      totalPages: pendingReview.reduce((sum, w) => sum + w.totalPages, 0)
    };
  }, [works]);

  const pendingWorks = useMemo(() => {
    return works.filter(w => w.status === 'submitted' || w.status === 'reviewing');
  }, [works]);

  const rejectedWorks = useMemo(() => {
    return works.filter(w => w.status === 'rejected');
  }, [works]);

  const handleStartReview = (workId: string) => {
    Taro.navigateTo({
      url: `/pages/page-review/index?workId=${workId}`
    });
  };

  const handleViewRepair = (workId: string) => {
    Taro.navigateTo({
      url: `/pages/repair/index?workId=${workId}`
    });
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.headerCard}>
        <Text className={styles.headerTitle}>
          {currentUser.role === 'editor' ? '待验收作品' : '返修任务'}
        </Text>
        <View className={styles.headerStats}>
          <View className={styles.statItem}>
            <Text className={styles.statBig}>{stats.pending}</Text>
            <Text className={styles.statSmall}>待验收作品</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statBig}>{stats.totalPages}</Text>
            <Text className={styles.statSmall}>总页数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statBig} style={{ color: '#FFB4B4' }}>{stats.rejected}</Text>
            <Text className={styles.statSmall}>需返修</Text>
          </View>
        </View>
      </View>

      {pendingWorks.length > 0 && (
        <View className={styles.section}>
          <SectionTitle title="待验收" extra={`${pendingWorks.length} 个作品`} />
          {pendingWorks.map(work => (
            <View key={work.id} onClick={() => handleStartReview(work.id)}>
              <WorkCard work={work} />
            </View>
          ))}
        </View>
      )}

      {rejectedWorks.length > 0 && (
        <View className={styles.section}>
          <SectionTitle title="返修中" extra={`${rejectedWorks.length} 个作品`} />
          {rejectedWorks.map(work => (
            <View key={work.id} onClick={() => handleViewRepair(work.id)}>
              <WorkCard work={work} />
            </View>
          ))}
        </View>
      )}

      {pendingWorks.length === 0 && rejectedWorks.length === 0 && (
        <View style={{ textAlign: 'center', padding: '80rpx 0', color: '#86909C', fontSize: '28rpx' }}>
          暂无需要处理的任务
        </View>
      )}
    </ScrollView>
  );
};

export default ReviewPage;
