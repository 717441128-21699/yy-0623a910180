import React, { useState } from 'react';
import { View, Text, Input, Textarea } from '@tarojs/components';
import Taro from '@tarojs/taro';
import styles from './index.module.scss';
import { useApp } from '@/store';
import { Term } from '@/types';

const CreatePage: React.FC = () => {
  const { currentUser, setWorks, works } = useApp();
  const [title, setTitle] = useState('');
  const [chapter, setChapter] = useState('');
  const [pageCount, setPageCount] = useState('');
  const [deadline, setDeadline] = useState('');
  const [termNote, setTermNote] = useState('');
  const [terms, setTerms] = useState<Term[]>([
    { id: 't1', original: '', translation: '', note: '' }
  ]);

  const addTerm = () => {
    setTerms([...terms, { id: `t${Date.now()}`, original: '', translation: '', note: '' }]);
  };

  const removeTerm = (id: string) => {
    if (terms.length > 1) {
      setTerms(terms.filter(t => t.id !== id));
    }
  };

  const updateTerm = (id: string, field: keyof Term, value: string) => {
    setTerms(terms.map(t => t.id === id ? { ...t, [field]: value } : t));
  };

  const handleUpload = () => {
    Taro.showToast({ title: '原图包上传功能演示', icon: 'none' });
  };

  const handleSubmit = () => {
    if (!title || !chapter || !pageCount || !deadline) {
      Taro.showToast({ title: '请填写完整信息', icon: 'none' });
      return;
    }

    const pages = Array.from({ length: parseInt(pageCount) || 0 }, (_, i) => ({
      id: `new_${Date.now()}_page_${i + 1}`,
      pageNumber: i + 1,
      originalImage: `https://picsum.photos/id/${300 + i}/600/800`,
      status: 'pending' as const,
      hasSceneChange: false,
      hasUnclearableText: false,
      needsEditorConfirm: false
    }));

    const newWork = {
      id: `work_${Date.now()}`,
      title,
      cover: `https://picsum.photos/id/${1015 + works.length}/400/600`,
      chapter: parseInt(chapter) || 1,
      editor: currentUser,
      status: 'pending' as const,
      deadline,
      createdAt: new Date().toLocaleString(),
      terms: terms.filter(t => t.original && t.translation),
      termNote,
      pages,
      totalPages: pages.length
    };

    setWorks(prev => [newWork, ...prev]);
    Taro.showToast({ title: '创建成功', icon: 'success' });
    setTimeout(() => Taro.navigateBack(), 1000);
  };

  return (
    <View className={styles.page}>
      <View className={styles.formCard}>
        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>作品名称
          </Text>
          <Input
            className={styles.input}
            placeholder="请输入作品名称"
            value={title}
            onInput={e => setTitle(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>话数
          </Text>
          <Input
            className={styles.input}
            type="number"
            placeholder="请输入话数"
            value={chapter}
            onInput={e => setChapter(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>总页数
          </Text>
          <Input
            className={styles.input}
            type="number"
            placeholder="请输入总页数"
            value={pageCount}
            onInput={e => setPageCount(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>
            <Text className={styles.required}>*</Text>交付截止时间
          </Text>
          <Input
            className={styles.input}
            placeholder="如：2025-01-20 18:00"
            value={deadline}
            onInput={e => setDeadline(e.detail.value)}
          />
        </View>
      </View>

      <View className={styles.formCard}>
        <View className={styles.formItem}>
          <Text className={styles.label}>上传原图包</Text>
          <View className={styles.uploadBox} onClick={handleUpload}>
            <Text className={styles.uploadIcon}>📁</Text>
            <Text className={styles.uploadText}>点击上传原图压缩包</Text>
          </View>
        </View>
      </View>

      <View className={styles.formCard}>
        <View className={styles.formItem}>
          <Text className={styles.label}>术语说明（选填）</Text>
          <Textarea
            className={styles.textarea}
            placeholder="补充说明译制要求、注意事项等"
            value={termNote}
            onInput={e => setTermNote(e.detail.value)}
          />
        </View>

        <View className={styles.formItem}>
          <Text className={styles.label}>术语对照表（选填）</Text>
          {terms.map(term => (
            <View key={term.id} className={styles.termItem}>
              <Input
                className={styles.termInput}
                placeholder="原文"
                value={term.original}
                onInput={e => updateTerm(term.id, 'original', e.detail.value)}
              />
              <Input
                className={styles.termInput}
                placeholder="译文"
                value={term.translation}
                onInput={e => updateTerm(term.id, 'translation', e.detail.value)}
              />
              {terms.length > 1 && (
                <View className={styles.termDelete} onClick={() => removeTerm(term.id)}>
                  <Text>-</Text>
                </View>
              )}
            </View>
          ))}
          <View className={styles.addTermBtn} onClick={addTerm}>
            <Text>+ 添加术语</Text>
          </View>
        </View>
      </View>

      <View className={styles.bottomBar}>
        <View className={styles.submitBtn} onClick={handleSubmit}>
          <Text>发布任务</Text>
        </View>
      </View>
    </View>
  );
};

export default CreatePage;
