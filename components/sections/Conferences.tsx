'use client'

import { useState } from 'react'

type Conf = { year: string; title: string; venue: string; index: string }

const conferences: Conf[] = [
  { year:'2026', title:'Explainable Deep Learning Solutions for Real-Time Clinical Decision Support in Liver Transplantation', venue:'SmartCom 2026', index:'Accepted for Publication' },
  { year:'2026', title:'A Soft Voting Ensemble Approach for Accurate and Reliable Sentiment Analysis', venue:'SmartCom 2026', index:'Accepted for Publication' },
  { year:'2025', title:'Automated Analysis of Blood Cell Images for Cancer Detection', venue:'ASSET 2025 — International Conference on AI Systems and Sustainable Technologies', index:'Scopus Indexed' },
  { year:'2025', title:'Movie Recommendation System with Collaborative Filtering', venue:'9th International Conference on Inventive Systems and Control (ICISC) 2025', index:'Scopus Indexed' },
  { year:'2025', title:'Preserving Connections: A Study on Churn Prediction in the Telecom Sector', venue:'9th International Conference on Inventive Systems and Control (ICISC) 2025', index:'Scopus Indexed' },
  { year:'2025', title:'The Transformative Role of AI in Public Health for Cancer Prevention, Early Detection, and Management', venue:'International Conference on Artificial Intelligence in Oncology (ICAIO) 2025', index:'Scopus Indexed' },
  { year:'2025', title:'Enhancing Supply Chain Traceability and Transparency Through Machine Learning Implementation', venue:'IGI Global — Interdisciplinary Approaches to AI, IoE, and ML, 2025', index:'Scopus Indexed' },
  { year:'2024', title:'Leveraging Deep Learning for Fraud Detection in Financial Transactions', venue:'ICTCS 2024 — ICT: Applications and Social Interfaces', index:'Scopus Indexed' },
  { year:'2024', title:'Natural Language Processing and Collocations for Generating Enhanced Health Data Insights', venue:'ICUIS 2024 — 4th International Conference on Ubiquitous Computing and Intelligent Information Systems (IEEE)', index:'DOI: 10.1109/ICUIS64676.2024.10866531' },
  { year:'2024', title:'Boosting Multi-Class Emotion Detection Through Hyperparameter Optimization', venue:'ICICNIS 2024 — International Conference on IoT Based Control Networks and Intelligent Systems (IEEE)', index:'DOI: 10.1109/ICICNIS64247.2024.10823278' },
  { year:'2024', title:'Intelligent Predictive Maintenance for Smart Building Systems', venue:'2nd International Conference on Self Sustainable Artificial Intelligence Systems (ICSSAS) 2024', index:'Scopus Indexed' },
  { year:'2024', title:'NL2Code: Harnessing Transformers for Automatic Code Generation from Natural Language Descriptions', venue:'International Conference on Smart Computing and Communication 2024', index:'Scopus Indexed' },
  { year:'2024', title:'Fake News Detection Using Machine Learning', venue:'Lecture Notes in Electrical Engineering, 2024', index:'Scopus Indexed' },
  { year:'2023', title:'Obstacle Detection Using Arduino Board and Bluetooth Control', venue:'ICTCS 2023 — Conference on ICT for Competitive Strategies', index:'Scopus Indexed' },
  { year:'2023', title:'Automated Image Captioning and Speech Synthesis', venue:'INCOFT 2023 — 2nd International Conference on Futuristic Technologies', index:'Scopus Indexed' },
  { year:'2023', title:'Application of Natural Language Processing (NLP) in Machine Learning', venue:'AECE 2023 — 3rd International Conference on Advancement in Electronics & Communication Engineering', index:'Scopus Indexed' },
  { year:'2023', title:'Cyclone Intensity Estimation Using CNN', venue:'International Conference on Self Sustainable Artificial Intelligence 2023', index:'Scopus Indexed' },
  { year:'2023', title:'Enhancing Brain Tumor Detection Classification by Computational Intelligence', venue:'2nd International Conference on Electronics and Renewable Systems 2023', index:'Scopus Indexed' },
  { year:'2022', title:'Comparative Analysis of Classification Models in Design Process of Ensemble Classifier', venue:'ICTCS 2022 — Dec 2022', index:'Scopus Indexed' },
  { year:'2022', title:'Ensemble Approach with Hyperparameter Tuning for Credit Worthiness Prediction', venue:'IEEE GCAT 2022 — 3rd Global Conference for Advancement in Technology (Oct 2022)', index:'IEEE · Scopus Indexed' },
  { year:'2022', title:'Explainable AI for Sentiment Analysis', venue:'ICTIS 2022 (Apr 2022)', index:'Scopus Indexed' },
  { year:'2022', title:'Mouse Cursor Control Using Facial Movements — An HCI Application', venue:'ICSCDS 2022 (Apr 2022)', index:'Scopus Indexed' },
  { year:'2022', title:'Analysis of Clustering Algorithms for Music Recommendation', venue:'7th International Conference for Convergence in Technology (I2CT) Apr 2022', index:'Scopus Indexed' },
  { year:'2022', title:'Fake News Detection using Machine Learning', venue:'ICEI 2022 (Mar 2022)', index:'Scopus Indexed' },
  { year:'2022', title:'A Comparative Study of Different Regression Techniques for House Price Prediction', venue:'IC-ICN-2022 (Feb 2022)', index:'Scopus Indexed' },
  { year:'2022', title:'Early Prediction of Employee Attrition using Data Mining Techniques', venue:'IC-ICN-2022 (Feb 2022)', index:'Scopus Indexed' },
  { year:'2022', title:'Movie Recommendation and Sentiment Analysis', venue:'ICIEA (Feb 2022)', index:'Scopus Indexed' },
  { year:'2022', title:'Design and Implementation of Multipurpose Chatbot', venue:'ICSSIT 2022 (Jan 2022)', index:'Scopus Indexed' },
  { year:'2021', title:'Hospital Management System using PHP and MySQL', venue:'International Conference on Recent Trends in Engineering and Technology (Nov 2021)', index:'Scopus Indexed' },
  { year:'2021', title:'Diabetes Prediction using Data Mining Techniques', venue:'International Conference on Recent Trends in Engineering and Technology (Nov 2021)', index:'Scopus Indexed' },
  { year:'2021', title:'Demystifying Machine Learning Applications in Breast Cancer Detection', venue:'International Conference on Recent Trends in Engineering and Technology (Nov 2021)', index:'Scopus Indexed' },
  { year:'2015', title:'Tactics for Providing Location Privacy Against Global Adversaries in Wireless Sensor Networks', venue:'International Conference on Computer, Communication and Control (IC4), Sep 2015', index:'Scopus Indexed' },
]

const yearFilters = ['all','2026','2025','2024','2023','2022','2021']

export default function Conferences({ active }: { active: boolean }) {
  const [filter, setFilter] = useState('all')

  const visible = conferences.filter((c) => filter === 'all' || c.year === filter)

  return (
    <section id="conferences" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Conference Papers</div>
        <h2 className="section-title">Conference Publications</h2>
        <p className="section-subtitle">40+ papers published and presented at Scopus-indexed international conferences.</p>

        <div className="pub-filters">
          {yearFilters.map((y) => (
            <button
              key={y}
              className={`filter-btn${filter === y ? ' active' : ''}`}
              onClick={() => setFilter(y)}
            >
              {y === 'all' ? 'All' : y}
            </button>
          ))}
        </div>

        <div className="conf-list">
          {visible.map((c, i) => (
            <div key={i} className="conf-card">
              <div className="conf-yr">{c.year}</div>
              <div>
                <div className="conf-title">{c.title}</div>
                <div className="conf-venue">{c.venue}</div>
                <div className="conf-index">{c.index}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
