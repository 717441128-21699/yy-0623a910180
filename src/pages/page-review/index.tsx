import React, { useState, useMemo } from 'react';
import { View, Text, Image, Swiper, SwiperItem, Textarea } from '@tarojs/components';
import Taro, { useRouter } from '@tarojs/taro';
import classNames from 'classnames';
import styles from './index.module.scss';
import { useApp } from '@/store';
import { ProblemTag } from '@/types';
import ProblemTagPicker from '@/components/ProblemTagPicker';

const PageReviewPage: React.FC = () => {
  const router = useRouter();
  const workId = router.params.workId as string;
  const { getWorkById, updateWork, updatePage, currentUser } = useApp();
  const work = getWorkById(workId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'approve' | 'reject'>('approve');
  const [selectedTags, setSelectedTags] = useState<ProblemTag[]>([]);
  const [comment, setComment] = useState('');
  const [pageResults, setPageResults] = useState<Record<string, 'approved' | 'rejected'>>({});

  const reviewablePages = useMemo(() => {
    return work?.pages.filter(p => p.status !== 'approved') || [];
  }, [work]);

  const currentPage = reviewablePages[currentIndex];

  const rejectedCount = useMemo(() => {
    return Object.values(pageResults).filter(r => r === 'rejected').length;
  }, [pageResults]);

  const approvedCount = useMemo(() => {
    return Object.values(pageResults).filter(r => r === 'approved').length;
  }, [pageResults]);

  if (!work) {
    return <View className={styles.page}><Text style={{ color: '#fff', padding: 100, display: 'block', textAlign: 'center' }}>作品不存在</Text></View>;
  }

  const handleApprove = () => {
    if (!currentPage) return;
    updatePage(workId, currentPage.id, { status: 'approved', problem: undefined });
    setPageResults(prev => ({ ...prev, [currentPage.id]: 'approved' }));
    setSelectedTags([]);
    setComment('');
    if (currentIndex < reviewablePages.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
    Taro.showToast({ title: '已通过', icon: 'success', duration: 800 });
  };

  const handleReject = () => {
    if (!currentPage) return;
    if (selectedTags.length === 0) {
      Taro.showToast({ title: '请至少选择一个问题标签', icon: 'none' });
      return;
    }
    updatePage(workId, currentPage.id, {
      status: 'rejected',
      problem: {
        tags: selectedTags,
        comment: comment || '请按照标签说明修改',
        createdAt: new Date().toLocaleString(),
        editor: currentUser
      }
    });
    setPageResults(prev => ({ ...prev, [currentPage.id]: 'rejected' }));
    setSelectedTags([]);
    setComment('');
    if (currentIndex < reviewablePages.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
    Taro.showToast({ title: '已退回修改', icon: 'none', duration: 800 });
  };

  const handleFinish = () => {
    const allRejected = work.pages.filter(p => p.status === 'rejected' || pageResults[p.id] === 'rejected');
    const hasRejected = allRejected.length > 0;
    updateWork(workId, {
      status: hasRejected ? 'rejected' : 'completed',
      rejectedPages: allRejected.length,
      reviewedAt: new Date().toLocaleString(),
      completedAt: hasRejected ? undefined : new Date().toLocaleString()
    });
    Taro.showModal({
      title: hasRejected ? '验收完成' : '全部通过',
      content: hasRejected
        ? `共 ${allRejected.length} 页需要修改，已生成返修清单`
        : '所有页面均已通过，作品已完成',
      showCancel: false,
      success: () => Taro.navigateBack()
    });
  };

  return (
    <View className={styles.page}>
      <View className={styles.swiperWrap}>
        <View className={styles.pageIndicator}>
          {currentIndex + 1} / {reviewablePages.length}
          {approvedCount > 0 && <Text style={{ color: '#52C41A', marginLeft: 16 }}>✓{approvedCount}</Text>}
          {rejectedCount > 0 && <Text style={{ color: '#F53F3F', marginLeft: 16 }}>✗{rejectedCount}</Text>}
        </View>

        {currentPage && (
          <View className={styles.pageMarkers}>
            {currentPage.hasSceneChange && (
              <View className={classNames(styles.marker, styles.markerWarn)}>改动分镜文字</View>
            )}
            {currentPage.hasUnclearableText && (
              <View className={classNames(styles.marker, styles.markerWarn)}>有无法清除的原文</View>
            )}
            {currentPage.needsEditorConfirm && (
              <View className={classNames(styles.marker, styles.markerConfirm)}>需要确认特殊译法</View>
            )}
          </View>
        )}

        {currentPage?.needsEditorConfirm && currentPage?.confirmNote && (
          <View className={styles.confirmNote}>
            💡 外包备注：{currentPage.confirmNote}
          </View>
        )}

        <Swiper
          className={styles.swiper}
          current={currentIndex}
          onChange={e => {
            setCurrentIndex(e.detail.current);
            setSelectedTags([]);
            setComment('');
          }}
          vertical={false}
        >
          {reviewablePages.map(page => (
            <SwiperItem key={page.id}>
              <Image
                className={styles.pageImage}
                src={page.letteredImage || page.originalImage}
                mode="widthFix"
              />
            </SwiperItem>
          ))}
        </Swiper>
      </View>

      <View className={styles.actionPanel}>
        <View className={styles.tabs}>
          <View
            className={classNames(styles.tab, { [styles.tabActive]: activeTab === 'approve' })}
            onClick={() => setActiveTab('approve')}
          >
            通过
          </View>
          <View
            className={classNames(styles.tab, { [styles.tabActive]: activeTab === 'reject' })}
            onClick={() => setActiveTab('reject')}
          >
            退回修改
          </View>
        </View>

        <View className={styles.panelContent}>
          {activeTab === 'reject' ? (
            <>
              <Text className={styles.tagTitle}>选择问题类型（可多选）</Text>
              <ProblemTagPicker value={selectedTags} onChange={setSelectedTags} />
              <Textarea
                className={styles.commentInput}
                placeholder="补充说明（选填），如：气泡溢出较多，请调整字号"
                value={comment}
                onInput={e => setComment(e.detail.value)}
                maxlength={200}
              />
            </>
          ) : (
            <View style={{ padding: '32rpx 0', textAlign: 'center', color: '#86909C', fontSize: 26 }}>
              当前页面确认无误，点击下方按钮通过
            </View>
          )}
        </View>

        <View className={styles.actionRow}>
          {activeTab === 'reject' ? (
            <View
              className={classNames(styles.btn, styles.btnReject, {
                [styles.btnRejectDisabled]: selectedTags.length === 0
              })}
              onClick={handleReject}
            >
              <Text>退回此页修改</Text>
            </View>
          ) : (
            <View className={classNames(styles.btn, styles.btnApprove)} onClick={handleApprove}>
              <Text>通过此页</Text>
            </View>
          )}
        </View>

        {(approvedCount > 0 || rejectedCount > 0) && (
          <View className={styles.finishBtn} onClick={handleFinish}>
            <Text>完成验收（{approvedCount + rejectedCount}/{reviewablePages.length}）</Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default PageReviewPage;
