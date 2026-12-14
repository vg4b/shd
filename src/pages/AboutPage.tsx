import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeo } from '../hooks/useSeo';
import { aboutPage } from '../i18n/trustPages';

const AboutPage: React.FC = () => {
  const { language, t } = useLanguage();
  const content = aboutPage[language];
  const withLanguage = (path: string) => (language === 'cs' ? `/${path}` : `/${language}/${path}`);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useSeo({ title: content.title, description: content.description, path: 'about', language });

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10 seo-content">
            <h1 className="mb-4">{content.heading}</h1>
            {content.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
            <p>
              <Link to={withLanguage('contact')}>{t('footer.links.contact')}</Link>
              {' · '}
              <Link to={withLanguage('privacy')}>{t('footer.links.privacy')}</Link>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
