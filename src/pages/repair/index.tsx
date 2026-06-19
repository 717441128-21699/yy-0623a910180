import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classNames from 'classnames';
import styles from './index.module.scss';
import { useApp } from '@/store';
import { PROBLEM_TAG_LABELS } from '@/types';

const RepairPage: React.FC = () => {
  const router = useRouter();
  const workId = router.params.workId as string;
  const { getWorkById, updateWork, updatePage, currentUser } = useApp();
  const work = getWorkById(workId);
  const [repaired, setRepaired] = useState<Set<string>>(new Set());

  const rejectedPages = useMemo(() => {
    return work?.pages.filter(p => p.status === 'rejected') || [];
  }, [work]);

  const repairedCount = useMemo(() => repaired.size, [repaired]);
  const progress = rejectedPages.length > 0 ? Math.round((repairedCount / rejectedPages.length) * 100) : 0;

  if (!work) {
    return <View><Text style={{ padding: 100, display: 'block', textAlign: 'center' }}>作品不存在</Text></View>;
  }

  const handleRepairUpload = (pageId: string) => {
    if (repaired.has(pageId)) return;
    setRepaired(prev => new Set([...prev, pageId]));
    updatePage(workId, pageId, {
      status: 'repaired',
      repairedImage: `https://picsum.photos/id/${500 + Math.floor(Math.random() * 50)}/600/800`,
      repairedAt: new Date().toLocaleString()
    });
    Taro.showToast({ title: '上传成功', icon: 'success', duration: 800 });
  };

  const handleSubmit = () => {
    if (repairedCount === 0) {
      Taro.showToast({ title: '请先上传返修页面', icon: 'none' });
      return;
    }
    updateWork(workId, {
      status: repairedCount === rejectedPages.length ? 'reviewing' : 'rejected',
      submittedAt: new Date().toLocaleString()
    });
    Taro.showModal({
      title: '提交成功',
      content: `已提交 ${repairedCount} 页返修，等待编辑再次验收`,
      showCancel: false,
      success: () => Taro.navigateBack()
    });
  };

  const isEditor = currentUser.role === 'editor';

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.summaryCard}>
        <Text className={styles.summaryTitle}>返修清单</Text>
        <Text className={styles.summaryWork}>{work.title} · 第 {work.chapter} 话</Text>
        <View className={styles.summaryStats}>
          <View className={styles.statItem}>
            <Text className={styles.statNum}>{rejectedPages.length}</Text>
            <Text className={styles.statLabel}>需修改页数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNum} style={{ color: '#FF7D00' }}>{repairedCount}</Text>
            <Text className={styles.statLabel}>已返修</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statNum} style={{ color: '#00B42A' }}>
              {rejectedPages.length - repairedCount}
            </Text>
            <Text className={styles.statLabel}>待处理</Text>
          </View>
        </View>
      </View>

      {rejectedPages.length > 0 ? (
        <View className={styles.repairList}>
          {rejectedPages.map(page => (
            <View key={page.id} className={styles.repairItem}>
              <View className={styles.repairHeader}>
                <View className={styles.imageWrap}>
                  <Image
                    className={styles.image}
                    src={page.repairedImage || page.letteredImage || page.originalImage}
                    mode="aspectFill"
                  />
                  <View className={styles.pageNum}>第 {page.pageNumber} 页</View>
                </View>
                <View className={styles.problemInfo}>
                  <View className={styles.problemTags}>
                    {page.problem?.tags.map(tag => (
                      <View key={tag} className={styles.problemTag}>
                        {PROBLEM_TAG_LABELS[tag]}
                      </View>
                    ))}
                  </View>
                  <Text className={styles.problemComment}>
                    {page.problem?.comment || '请根据问题标签进行修改'}
                  </Text>
                  {page.problem && (
                    <Text className={styles.editorInfo}>
                      — {page.problem.editor.name} · {page.problem.createdAt}
                    </Text>
                  )}
                </View>
              </View>
              {!isEditor && (
                <View className={styles.repairAction}>
                  <View
                    className={classNames(styles.uploadBtn, {
                      [styles.uploaded]: repaired.has(page.id) || page.status === 'repaired'
                    })}
                    onClick={() => handleRepairUpload(page.id)}
                  >
                    <Text>
                      {(repaired.has(page.id) || page.status === 'repaired') ? '✓ 已重新上传' : '上传修改后的页面'}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          ))}
        </View>
      ) : (
        <View style={{ textAlign: 'center', padding: '80rpx 0', color: '#86909C', fontSize: 28 }}>
          暂无需要返修的页面
        </View>
      )}

      {!isEditor && rejectedPages.length > 0 && (
        <View className={styles.bottomBar}>
          <Text className={styles.progressText}>
            已返修 {repairedCount}/{rejectedPages.length} 页（{progress}%）
          </Text>
          <View className={styles.submitBtn} onClick={handleSubmit}>
            <Text>提交返修</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

export default RepairPage;
