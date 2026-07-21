import { useState, useEffect, useMemo } from 'react';
import syllabusData from '../data/syllabus.json';

const TARGET_DATE = new Date('2026-12-31T23:59:59Z');

export function useProgress() {
  const [completedItems, setCompletedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('gate_progress');
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('gate_progress', JSON.stringify(completedItems));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [completedItems]);

  const toggleItem = (id) => {
    setCompletedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const stats = useMemo(() => {
    let total = 0;
    syllabusData.sections.forEach(s => {
      total += s.topics.length;
    });
    const completed = completedItems.length;
    const remainingTopics = total - completed;
    
    const now = new Date();
    const daysLeft = Math.max(0, Math.floor((TARGET_DATE - now) / (1000 * 60 * 60 * 24)));
    const weeksLeft = daysLeft / 7;
    
    const velocity = weeksLeft > 0 ? (remainingTopics / weeksLeft).toFixed(1) : '0.0';
    
    return { total, completed, daysLeft, velocity };
  }, [completedItems]);

  return { completedItems, toggleItem, stats };
}
