import React, { useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import styles from './index.module.scss';
import { useApp } from '@/store';
import { WORK_STATUS_LABELS, WORK_STATUS_COLORS } from '@/types';
import PageCard from '@/components/PageCard';
import SectionTitle from '@/components/SectionTitle';

const WorkDetailPage: React.FC = () => {
  const router = useRouter();
  const workId = router.params.id as string;
  const { getWorkById, currentUser, updateWork } = useApp();
  const work = getWorkById(workId);

  const rejectedPages = useMemo(() => {
    return work?.pages.filter(p => p.status === 'rejected') || [];
  }, [work]);

  if (!work) {
    return (
      <View className={styles.page}>
        <Text style={{ textAlign: 'center', display: 'block', padding: '100rpx 0' }}>作品不存在</Text>
      </View>
    );
  }

  const handleAcceptOrder = () => {
    updateWork(work.id, {
      status: 'in_progress',
      outsourcer: currentUser
    });
    Taro.showToast({ title: '接单成功', icon: 'success' });
  };

  const handleSubmit = () => {
    Taro.navigateTo({
      url: `/pages/submit/index?workId=${work.id}`
    });
  };

  const handleReview = () => {
    Taro.navigateTo({
      url: `/pages/page-review/index?workId=${work.id}`
    });
  };

  const handleRepair = () => {
    Taro.navigateTo({
      url: `/pages/repair/index?workId=${work.id}`
    });
  };

  const isEditor = currentUser.role === 'editor';
  const isOutsourcer = currentUser.role === 'outsourcer';

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.header}>
        <View className={styles.workInfo}>
          <Image className={styles.cover} src={work.cover} mode="aspectFill" />
          <View className={styles.info}>
            <View>
              <Text className={styles.title}>{work.title}</Text>
              <Text className={styles.chapter}>第 {work.chapter} 话 · 共 {work.totalPages} 页</Text>
            </View>
            <View
              className={styles.statusBadge}
              style={{
                background: `rgba(${hexToRgb(WORK_STATUS_COLORS[work.status])}, 0.1)`,
                color: WORK_STATUS_COLORS[work.status]
              }}
            >
              {WORK_STATUS_LABELS[work.status]}
            </View>
          </View>
        </View>
      </View>

      <View className={styles.metaCard}>
        <View className={styles.metaRow}>
          <Text className={styles.metaLabel}>编辑</Text>
          <Text className={styles.metaValue}>{work.editor.name}</Text>
        </View>
        <View className={styles.metaRow}>
          <Text className={styles.metaLabel}>外包团队</Text>
          <Text className={styles.metaValue}>{work.outsourcer?.name || '待分配'}</Text>
        </View>
        <View className={styles.metaRow}>
          <Text className={styles.metaLabel}>交付截止</Text>
          <Text className={styles.metaValue}>{work.deadline}</Text>
        </View>
        <View className={styles.metaRow}>
          <Text className={styles.metaLabel}>创建时间</Text>
          <Text className={styles.metaValue}>{work.createdAt}</Text>
        </View>
        {work.submittedAt && (
          <View className={styles.metaRow}>
            <Text className={styles.metaLabel}>提交时间</Text>
            <Text className={styles.metaValue}>{work.submittedAt}</Text>
          </View>
        )}
      </View>

      <View className={styles.section}>
        <SectionTitle title="术语要求" />
        {work.termNote && (
          <View style={{ background: '#FFF7E6', padding: 24, borderRadius: 12, marginBottom: 16, fontSize: 24, color: '#D48806' }}>
            {work.termNote}
          </View>
        )}
        {work.terms.length > 0 ? (
          <View className={styles.termList}>
            {work.terms.map(term => (
              <View key={term.id} className={styles.termItem}>
                <Text className={styles.termOriginal}>{term.original}</Text>
                <Text className={styles.termArrow}>→</Text>
                <View style={{ flex: 1 }}>
                  <Text className={styles.termTranslation}>{term.translation}</Text>
                  {term.note && <Text className={styles.termNote}>{term.note}</Text>}
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={{ background: '#fff', padding: 32, borderRadius: 12, textAlign: 'center', color: '#86909C', fontSize: 26 }}>
            暂无术语要求
          </View>
        )}
      </View>

      {rejectedPages.length > 0 && (
        <View className={styles.section}>
          <SectionTitle title={`返修清单（${rejectedPages.length}页）`} />
          <View className={styles.pageGrid}>
            {rejectedPages.map(page => (
              <PageCard key={page.id} page={page} />
            ))}
          </View>
        </View>
      )}

      <View className={styles.section}>
        <SectionTitle title={`页面列表（${work.pages.length}页）`} />
        <View className={styles.pageGrid}>
          {work.pages.map(page => (
            <PageCard key={page.id} page={page} />
          ))}
        </View>
      </View>

      <View className={styles.bottomBar}>
        {isEditor && (work.status === 'submitted' || work.status === 'reviewing') && (
          <>
            <View className={`${styles.btn} ${styles.btnSecondary}`} onClick={handleRepair}>
              <Text>查看返修</Text>
            </View>
            <View className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleReview}>
              <Text>开始验收</Text>
            </View>
          </>
        )}
        {isOutsourcer && work.status === 'pending' && (
          <View className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleAcceptOrder}>
            <Text>立即接单</Text>
          </View>
        )}
        {isOutsourcer && (work.status === 'in_progress' || work.status === 'rejected') && (
          <>
            {work.status === 'rejected' && (
              <View className={`${styles.btn} ${styles.btnWarn}`} onClick={handleRepair}>
                <Text>处理返修 ({rejectedPages.length})</Text>
              </View>
            )}
            <View className={`${styles.btn} ${styles.btnPrimary}`} onClick={handleSubmit}>
              <Text>提交嵌字</Text>
            </View>
          </>
        )}
        {work.status === 'completed' && (
          <View className={`${styles.btn} ${styles.btnSecondary}`} style={{ opacity: 0.6 }}>
            <Text>已完成</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (result) {
    return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
  }
  return '0, 0, 0';
}

export default WorkDetailPage;
