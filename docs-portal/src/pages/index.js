import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Быстрый старт →
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            style={{marginLeft: '12px', color: '#fff', borderColor: '#fff'}}
            to="/docs/api/libretranslate-api">
            Справочник REST API
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  return (
    <Layout
      title="Главная"
      description="Документация разработчика и справочник REST API LibreTranslate">
      <HomepageHeader />
      <main style={{padding: '3rem 0'}}>
        <div className="container">
          <div className="row">
            <div className="col col--4">
              <h3>Single Sourcing</h3>
              <p>
                Справочник API генерируется напрямую из спецификации{' '}
                <code>openapi.yaml</code> без ручного дублирования параметров.
              </p>
            </div>
            <div className="col col--4">
              <h3>Интерактивная песочница</h3>
              <p>
                Тестируйте запросы <code>/translate</code>, <code>/detect</code> и{' '}
                <code>/languages</code> прямо со страниц документации.
              </p>
            </div>
            <div className="col col--4">
              <h3>Стандарты ЕСПД и OpenAPI</h3>
              <p>
                Проект объединяет современный веб-портал для разработчиков и
                документацию по ГОСТ 19.504-79 в едином Git-репозитории.
              </p>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
