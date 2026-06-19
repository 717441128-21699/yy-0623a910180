import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classNames from 'classnames';
import styles from './index.module.scss';
import { useApp } from '@/store';

const SubmitPage: React.FC = () => {
  const router = useRouter();
  const workId = router.params.workId as string;
  const { getWorkById, updateWork, updatePage } = useApp();
  const work = getWorkById(workId);
  const [submitted, setSubmitted] = useState<Set<string>>(new Set());

  const submittedCount = useMemo(() => submitted.size, [submitted]);
  const progress = work ? Math.round((submittedCount / work.pages.length) * 100) : 0;

  if (!work) {
    return <View><Text style={{ padding: 100, display: 'block', textAlign: 'center' }}>作品不存在</Text></View>;
  }

  const togglePageMark = (pageId: string, mark: 'hasSceneChange' | 'hasUnclearableText' | 'needsEditorConfirm') => {
    const page = work.pages.find(p => p.id === pageId);
    if (page) {
      updatePage(workId, pageId, { [mark]: !page[mark] } as any);
    }
  };

  const handleUploadPage = (pageId: string) => {
    setSubmitted(prev => new Set([...prev, pageId]));
    updatePage(workId, pageId, {
      letteredImage: `https://picsum.photos/id/${400 + Math.floor(Math.random() * 50)}/600/800`,
      status: 'submitted'
    });
  };

  const handleSubmitAll = () => {
    if (submittedCount === 0) {
      Taro.showToast({ title: '请先上传嵌字页面', icon: 'none' });
      return;
    }
    updateWork(workId, {
      status: 'submitted',
      submittedAt: new Date().toLocaleString()
    });
    Taro.showToast({ title: '提交成功', icon: 'success' });
    setTimeout(() => Taro.navigateBack(), 1000);
  };

  return (
    <ScrollView className={styles.page} scrollY>
      <View className={styles.headerCard}>
        <Text className={styles.workTitle}>{work.title}</Text>
        <Text className={styles.workSub}>第 {work.chapter} 话 · 共 {work.pages.length} 页 · 截止 {work.deadline}</Text>
      </View>

      <View style={{ marginBottom: 24 }}>
        <Text style={{ fontSize: 30, fontWeight: 600, marginBottom: 16 }}>上传嵌字页面</Text>
      </View>

      <View className={styles.pageGrid}>
        {work.pages.map(page => {
          const isSubmitted = submitted.has(page.id) || page.status === 'submitted';
          return (
            <View key={page.id} className={styles.pageCard}>
              <View className={styles.imageWrap} onClick={() => !isSubmitted && handleUploadPage(page.id)}>
                <Image
                  className={styles.image}
                  src={page.letteredImage || page.originalImage}
                  mode="aspectFill"
                />
                <View className={styles.pageNum}>第 {page.pageNumber} 页</View>
                <View
                  className={styles.statusBadge}
                  style={{
                    background: isSubmitted ? 'rgba(0, 180, 42, 0.9)' : 'rgba(134, 144, 156, 0.9)',
                    color: '#fff'
                  }}
                >
                  {isSubmitted ? '已上传' : '点击上传'}
                </View>
              </View>
              <View className={styles.pageInfo}>
                <View className={styles.pageInfoRow}>
                  <View
                    className={classNames(styles.checkItem)}
                    onClick={() => togglePageMark(page.id, 'hasSceneChange')}
                  >
                    <View className={classNames(styles.checkDot, { [styles.checkDotActive]: page.hasSceneChange })}>
                      {page.hasSceneChange && <Text>✓</Text>}
                    </View>
                    <Text>改动分镜</Text>
                  </View>
                </View>
                <View className={styles.pageInfoRow}>
                  <View
                    className={styles.checkItem}
                    onClick={() => togglePageMark(page.id, 'hasUnclearableText')}
                  >
                    <View className={classNames(styles.checkDot, { [styles.checkDotActive]: page.hasUnclearableText })}>
                      {page.hasUnclearableText && <Text>✓</Text>}
                    </View>
                    <Text>残留原文</Text>
                  </View>
                </View>
                <View className={styles.pageInfoRow}>
                  <View
                    className={styles.checkItem}
                    onClick={() => togglePageMark(page.id, 'needsEditorConfirm')}
                  >
                    <View className={classNames(styles.checkDot, { [styles.checkDotActive]: page.needsEditorConfirm })}>
                      {page.needsEditorConfirm && <Text>✓</Text>}
                    </View>
                    <Text>需编辑确认</Text>
                  </View>
                </View>
              </View>
            </View>
          );
        })}
      </View>

      <View className={styles.bottomBar}>
        <Text className={styles.progressText}>
          已上传 {submittedCount}/{work.pages.length} 页（{progress}%）
        </Text>
        <View className={styles.submitBtn} onClick={handleSubmitAll}>
          <Text>提交验收</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default SubmitPage;
