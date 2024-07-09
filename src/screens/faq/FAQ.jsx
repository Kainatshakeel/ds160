import React from 'react';
import { Collapse } from 'antd';
import '../../style/faq/FAQ.scss';

import { useTranslation } from 'react-i18next';

const { Panel } = Collapse;

const FAQ = () => {
  const { t } = useTranslation();

  const faqs = [
    {
      question: t("returnPolicy"),
      answer: t("returnPolicyAnswer"),
    },
    {
      question: t("trackOrder"),
      answer: t("trackOrderAnswer"),
    },
    {
      question: t("bulkPurchase"),
      answer: t("bulkPurchaseAnswer"),
    },
    // Add more FAQs as needed
  ];

  return (
    <div className="faq-container">
      <div className="hero-section">
        <h1>{t("faqTitle")}</h1>
        <p>{t("faqDescription")}</p>
      </div>
      <div className="faq-section">
        <Collapse accordion>
          {faqs.map((faq, index) => (
            <Panel header={faq.question} key={index}>
              <p>{faq.answer}</p>
            </Panel>
          ))}
        </Collapse>
      </div>
    </div>
  );
};

export default FAQ;
