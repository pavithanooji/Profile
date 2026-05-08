'use client'

import { useState } from 'react'

type Pub = {
  num: number
  title: string
  journal: string
  tags: { label: string; cls?: string }[]
  year?: string
  doi?: { href: string; label: string }
  cat: 'scopus' | 'abdc' | 'peer'
}

const pubs: Pub[] = [
  { num:1, cat:'scopus', title:'MedIntelliCare: Neurodynamic-inspired AI for medical decision support by integrating retrieval-augmented generation with multimodal cognitive processing', journal:'Cognitive Neurodynamics, Springer, 2026', tags:[{label:'Scopus'},{label:'WoS',cls:'wos'}], year:'2026', doi:{href:'https://doi.org/10.1007/s11571-026-10429-z',label:'↗ DOI Link'} },
  { num:2, cat:'scopus', title:'Optimizing Corporate Risk Prediction: A Hyperparameter Tuning Approach for Enhanced Performance', journal:'International Journal of Engineering Trends and Technology (IJETT), vol. 74, no. 2, pp. 345-352, 2026', tags:[{label:'Scopus'}], year:'2026' },
  { num:3, cat:'scopus', title:'An Explainable Deep Learning Model for Classification and Analysis of Alzheimer\'s Disease for Clinical Trust', journal:'Engineering, Technology & Applied Science Research, vol. 15, no. 6, pp. 28762–28768, Dec. 2025', tags:[{label:'Scopus'},{label:'WoS',cls:'wos'}], year:'2025' },
  { num:4, cat:'scopus', title:'Cutting-Edge Techniques for Detecting Fake Reviews', journal:'EAI Endorsed Transactions on AI and Robotics, vol. 4, Jul. 2025', tags:[{label:'Scopus'}], year:'2025' },
  { num:5, cat:'scopus', title:'Machine Learning Models for Diabetes Risk Assessment', journal:'International Journal of Intelligent Systems and Applications in Engineering (IJISAE), 2024', tags:[{label:'Scopus'}], year:'2024' },
  { num:6, cat:'scopus', title:'Efficient Defense Against Adversarial Attacks', journal:'Journal of Computational Analysis and Applications, 2024', tags:[{label:'Scopus'}], year:'2024' },
  { num:7, cat:'scopus', title:'Interpretive Ensemble Framework for Credit Default Risk Forecasting', journal:'International Journal of Intelligent Systems and Applications in Engineering (IJISAE), 2024', tags:[{label:'Scopus'}], year:'2024' },
  { num:8, cat:'scopus', title:'Explainable Ensemble Technique for Enhancing Credit Risk Prediction', journal:'IAES International Journal of Artificial Intelligence, 2024', tags:[{label:'Scopus'}], year:'2024' },
  { num:9, cat:'scopus', title:'Explainable Multistage Ensemble 1D Convolutional Neural Network for Trustworthy Credit Decision', journal:'International Journal of Advanced Computer Science and Applications (IJACSA), 2024', tags:[{label:'Scopus'}], year:'2024' },
  { num:10, cat:'scopus', title:'A Novel Multi-Stage Stacked Ensemble Classifier using Heterogeneous Base Learners', journal:'International Journal of Engineering Trends and Technology (IJETT), 2023', tags:[{label:'Scopus'}], year:'2023' },
  { num:11, cat:'scopus', title:'Adaptive One-Dimensional Convolutional Neural Network for Tabular Data', journal:'Journal on Recent and Innovation Trends in Computing and Communication (IJRITCC), 2023', tags:[{label:'Scopus'}], year:'2023' },
  { num:12, cat:'scopus', title:'Optimizing Machine Learning Models: An Adaptive Hyperparameter Tuning Approach', journal:'International Journal of Intelligent Systems and Applications in Engineering (IJISAE), 2023', tags:[{label:'Scopus'}], year:'2023' },
  { num:13, cat:'scopus', title:'Brain Tumor Classification using Machine Learning', journal:'Journal of Pharmaceutical Research International, 33(59A), pp. 790–797, 2021', tags:[{label:'Scopus'}], year:'2021', doi:{href:'https://doi.org/10.9734/jpri/2021/v33i59A34330',label:'↗ DOI'} },
  { num:14, cat:'scopus', title:'Comparative Analysis of Regression Algorithms for College Prediction', journal:'Design Engineering (Toronto), pp. 6631–6643, Dec. 2021', tags:[{label:'Scopus'}], year:'2021' },
  { num:15, cat:'abdc', title:'Machine Learning for Credit Default Prediction in SMEs: A Study from Emerging Economy', journal:'Accountancy Business and Public Interest (ABDC B Category)', tags:[{label:'ABDC B',cls:'abdc'}] },
  { num:16, cat:'abdc', title:'Smart Financial Management System Based on Machine Learning and Big Data Analytics', journal:'Manager – The British Journal of Administrative Management (ABDC C Category)', tags:[{label:'ABDC C',cls:'abdc'}] },
  { num:17, cat:'peer', title:'Movie Recommendation and Sentiment Analysis Using Machine Learning', journal:'Global Transitions (Elsevier), 2022', tags:[{label:'Elsevier'},{label:'Peer Reviewed',cls:'wos'}], year:'2022', doi:{href:'https://doi.org/10.1016/j.gltp.2022.03.012',label:'↗ DOI'} },
]

const filters = [
  { key: 'all', label: 'All' },
  { key: 'scopus', label: 'Scopus / WoS' },
  { key: 'abdc', label: 'ABDC' },
  { key: 'peer', label: 'Peer Reviewed' },
]

export default function Publications({ active }: { active: boolean }) {
  const [filter, setFilter] = useState('all')

  const visible = pubs.filter((p) => filter === 'all' || p.cat === filter)

  return (
    <section id="publications" className={active ? 'active' : ''}>
      <div className="section-inner">
        <div className="rule" />
        <div className="section-eyebrow">Scholarly Output</div>
        <h2 className="section-title">Journal Publications</h2>
        <p className="section-subtitle">Peer-reviewed contributions to Scopus, Web of Science, ABDC, and leading international journals.</p>

        <div className="pub-filters">
          {filters.map((f) => (
            <button
              key={f.key}
              className={`filter-btn${filter === f.key ? ' active' : ''}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="pub-list">
          {visible.map((p) => (
            <div key={p.num} className="pub-card">
              <div className="pub-num">{p.num}</div>
              <div className="pub-content">
                <div className="pub-title">{p.title}</div>
                <div className="pub-journal">{p.journal}</div>
                <div className="pub-tags">
                  {p.tags.map((t, i) => (
                    <span key={i} className={`pub-tag${t.cls ? ' ' + t.cls : ''}`}>{t.label}</span>
                  ))}
                  {p.year && <span className="pub-year">{p.year}</span>}
                </div>
                {p.doi && (
                  <a className="pub-doi" href={p.doi.href} target="_blank" rel="noreferrer">{p.doi.label}</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
