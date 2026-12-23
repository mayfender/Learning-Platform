import { useState } from 'react';
import { strings } from '@/app/strings';
import { UpdateBanner } from '@/app/UpdateBanner';
import { useProgress } from '@/app/ProgressProvider';
import { Button } from '@/ui/Button';
import styles from '@/app/routes/Home.module.css';

export function Home() {
  const { currentLearner, createLearner } = useProgress();
  const [nickname, setNickname] = useState('');

  if (!currentLearner) {
    const trimmed = nickname.trim();
    const valid = trimmed.length >= 1 && trimmed.length <= 20;

    return (
      <div>
        <h1>{strings.home.welcomeTitle}</h1>
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            if (valid) void createLearner(trimmed);
          }}
        >
          <label htmlFor="nickname">{strings.home.nicknameLabel}</label>
          <input
            id="nickname"
            className={styles.input}
            type="text"
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            maxLength={40}
          />
          <p className={styles.hint}>{strings.home.nicknameHint}</p>
          <Button type="submit" disabled={!valid}>
            {strings.home.startButton}
          </Button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <h1>{strings.home.greeting(currentLearner.nickname)}</h1>
      {strings.menu.map((group) => (
        <section key={group.id} aria-labelledby={`menu-${group.id}`}>
          <h2 id={`menu-${group.id}`}>{group.title}</h2>
          <ul className={styles.activityList}>
            {group.topics.map((topic) => (
              <li key={topic.folder}>
                {/* หน้าบทเรียนเป็นไฟล์ static ใน public/topics จึงใช้ <a> ธรรมดา ไม่ผ่าน router */}
                <a
                  className={styles.activityCard}
                  href={`${import.meta.env.BASE_URL}topics/${topic.folder}/index.html`}
                >
                  {topic.title}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <UpdateBanner />
    </div>
  );
}
