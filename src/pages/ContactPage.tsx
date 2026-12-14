import React, { useEffect } from 'react';
import Layout from '../components/Layout';
import { useLanguage } from '../contexts/LanguageContext';
import { useSeo } from '../hooks/useSeo';
import { contactPage, OPERATOR } from '../i18n/trustPages';

const ContactPage: React.FC = () => {
  const { language } = useLanguage();
  const content = contactPage[language];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useSeo({ title: content.title, description: content.description, path: 'contact', language });

  return (
    <Layout>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-10 seo-content">
            <h1 className="mb-4">{content.heading}</h1>
            <div className="bg-light p-4 rounded mb-4">
              <ul className="list-unstyled mb-0">
                <li className="mb-2">
                  <strong>{content.operatorLabel}:</strong> {OPERATOR.name}
                </li>
                <li className="mb-2">
                  <strong>{content.idLabel}:</strong> {OPERATOR.companyId}
                </li>
                <li className="mb-2">
                  <strong>{content.addressLabel}:</strong> {OPERATOR.address}
                </li>
                <li>
                  <strong>{content.emailLabel}:</strong>{' '}
                  <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
                </li>
              </ul>
            </div>
            {content.paragraphs.map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactPage;
