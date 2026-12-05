export type PubType = 'journal' | 'conference';
export type Quartile = 'Q1' | 'Q2' | 'Q3' | 'Q4';
/** Research Interest tags shared with the About page */
export type ResearchTopic = 'Health' | 'Bio' | 'Time' | 'Vision' | 'Apps';

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  type: PubType;
  url?: string;
  doi?: string;
  selected?: boolean;
  /** Indexing label, e.g. SCIE / SCI / ESCI */
  indexing?: string;
  /** Journal Impact Factor */
  if?: number;
  /** JCR rank percentile, e.g. "25%" */
  jcr?: string;
  /** JCR best quartile */
  quartile?: Quartile;
  /** 1–3 Research Interest tags */
  topics: ResearchTopic[];
};

export const publications: Publication[] = [
  {
    title:
      'AI-Driven Early Warning Systems in Emergency Care: Implementing a Multi-Gradient Network for Real-Time Clinical Deterioration Prediction',
    authors:
      'Trong-Nghia Nguyen, Soo-Hyung Kim, Bo-Gun Kho, Van-Thien Luong, Hong-Hai Nguyen, Van-Thong Huynh',
    venue: 'Journal of Medical Systems',
    year: 2026,
    type: 'journal',
    url: 'https://link.springer.com/article/10.1007/s10916-026-02498-8',
    doi: '10.1007/s10916-026-02498-8',
    indexing: 'SCIE',
    if: 8.8,
    quartile: 'Q1',
    topics: ['Health', 'Time'],
  },
  {
    title:
      'MaRENet: Masked attention and Recurrent Encoding for transaction-level credit card fraud detection',
    authors:
      'Duc-Anh Nguyen, Kim-Ngan Thi Nguyen, Trong-Nghia Nguyen, Vu-Duc Ngo, Huan Vu, Tien-Cuong Nguyen, Mai Xuan Trang, Thien Van Luong',
    venue: 'Cluster Computing',
    year: 2026,
    type: 'journal',
    url: 'https://link.springer.com/article/10.1007/s10586-026-06747-w',
    doi: '10.1007/s10586-026-06747-w',
    indexing: 'SCIE',
    if: 5.5,
    quartile: 'Q1',
    topics: ['Apps', 'Time'],
  },
  {
    title:
      'Multi-Type Clinical Interaction Modeling for Identifying Factors Associated with Cardiovascular Disease in Obstructive Sleep Apnea via an Interpretable Heterogeneous Graph Transformer',
    authors:
      'Thanh-Cong Do, Hyung-Jeong Yang, Myungeun Lee, Jinwon Heo, Hyung-Chae Yang, Jaehun Choi, Duy-Phuong Dao, Trong-Nghia Nguyen',
    venue: 'Healthcare, Vol. 14, No. 22, 3869',
    year: 2026,
    type: 'journal',
    url: 'https://www.mdpi.com/2227-9032/14/22/3869',
    doi: '10.3390/healthcare14223869',
    indexing: 'SCIE',
    if: 3.4,
    quartile: 'Q1',
    topics: ['Health'],
  },
  {
    title:
      'Band2CleanFormer: Integrating band-specific processing and inter-band attention for robust EEG denoising',
    authors: 'Battulga Ulziisaikhan, Trong-Nghia Nguyen, Soo-Hyung Kim',
    venue: 'Biomedical Signal Processing and Control, Vol. 119, 109860',
    year: 2026,
    type: 'journal',
    url: 'https://www.sciencedirect.com/science/article/pii/S1746809426004143',
    doi: '10.1016/j.bspc.2026.109860',
    indexing: 'SCIE',
    if: 5.7,
    jcr: '25%',
    quartile: 'Q2',
    topics: ['Bio'],
  },
  {
    title:
      'MediFusion-Flex: An Adaptive Multimodal Deep Learning Framework for Clinical Deterioration Prediction in Emergency Medicine',
    authors:
      'Trong-Nghia Nguyen, Hong-Hai Nguyen, Ngoc Tu Vu, Tuan Anh Tran, Soo-Hyung Kim, Bo-Gun Kho, Van-Thong Huynh',
    venue:
      'Multi-disciplinary Trends in Artificial Intelligence (MIWAI 2025), LNCS Vol. 16355, pp. 115–126, Springer',
    year: 2026,
    type: 'conference',
    url: 'https://link.springer.com/chapter/10.1007/978-981-95-4963-4_10',
    doi: '10.1007/978-981-95-4963-4_10',
    selected: true,
    topics: ['Health', 'Time'],
  },
  {
    title:
      'Pain Presence, Not Location: A Causal and Information-Theoretic Analysis of Pain Assessment from Peripheral Physiology',
    authors: 'Hong Hai Nguyen, Thuy Thi Pham, Trong-Nghia Nguyen, Van Thong Huynh',
    venue:
      'International Conference on Affective Computing and Intelligent Interaction Workshops and Demos (ACIIW), pp. 1–7',
    year: 2026,
    type: 'conference',
    url: 'https://ieeexplore.ieee.org/document/11712100',
    doi: '10.1109/ACIIW71585.2026.11712100',
    topics: ['Bio', 'Health'],
  },
  {
    title:
      'SMILESGNN: Interpretable Clinical Toxicity Prediction via SMILES-Graph Cross-Attention Fusion',
    authors:
      'Quang Minh Nguyen, Thuy Quynh Nguyen, Duc Minh Le, Ho Nhat Minh Nguyen, Thanh Long Dai Doan, Trong-Nghia Nguyen',
    venue:
      'International Conference on Multimedia Analysis and Pattern Recognition (MAPR), pp. 466–471',
    year: 2026,
    type: 'conference',
    url: 'https://ieeexplore.ieee.org/document/11685822',
    doi: '10.1109/MAPR72750.2026.11685822',
    topics: ['Apps'],
  },
  {
    title: 'Temporal Variational Autoencoder Model for In-hospital Clinical Emergency Prediction',
    authors:
      'Trong-Nghia Nguyen, Soo-Hyung Kim, Bo-Gun Kho, Nhu-Tai Do, Ngumimi-Karen Iyortsuun, Hyung-Jeong Yang',
    venue: 'Biomedical Signal Processing and Control, Vol. 100, Part C, 106975',
    year: 2025,
    type: 'journal',
    url: 'https://doi.org/10.1016/j.bspc.2024.106975',
    doi: '10.1016/j.bspc.2024.106975',
    indexing: 'SCIE',
    if: 5.7,
    jcr: '25%',
    quartile: 'Q2',
    topics: ['Health', 'Time'],
  },
  {
    title:
      'Dual-stream transformer approach for pain assessment using visual-physiological data modeling',
    authors:
      'Minh-Duc Nguyen, Hyung-Jeong Yang, Duy-Phuong Dao, Soo-Hyung Kim, Seung-Won Kim, Ji-Eun Shin, Ngoc Anh Thi Nguyen, Trong-Nghia Nguyen, et al.',
    venue: 'PeerJ Computer Science, 11:e3158',
    year: 2025,
    type: 'journal',
    url: 'https://doi.org/10.7717/peerj-cs.3158',
    doi: '10.7717/peerj-cs.3158',
    indexing: 'SCIE',
    if: 2.9,
    quartile: 'Q2',
    topics: ['Vision', 'Bio', 'Health'],
  },
  {
    title:
      'Explainable Deep Contrastive Federated Learning System for Early Prediction of Clinical Status in Intensive Care Unit',
    authors:
      'Trong-Nghia Nguyen, Hyung-Jeong Yang, Bo-Gun Kho, Sae-Ryung Kang, Soo-Hyung Kim',
    venue: 'IEEE Access, Vol. 12, pp. 117176–117202',
    year: 2024,
    type: 'journal',
    url: 'https://ieeexplore.ieee.org/abstract/document/10643963',
    doi: '10.1109/ACCESS.2024.3447759',
    indexing: 'SCIE',
    if: 3.6,
    quartile: 'Q2',
    topics: ['Health', 'Time'],
  },
  {
    title:
      'Multi-Gradient Siamese Temporal Model for the Prediction of Clinical Events in Rapid Response Systems',
    authors: 'Trong-Nghia Nguyen, Soo-Hyung Kim, Bo-Gun Kho, Hyung-Jeong Yang',
    venue: 'IEEE Intelligent Systems, Vol. 39, no. 6, pp. 58–69',
    year: 2024,
    type: 'journal',
    url: 'https://ieeexplore.ieee.org/document/10559396',
    doi: '10.1109/MIS.2024.3408290',
    selected: true,
    indexing: 'SCIE',
    if: 6.1,
    quartile: 'Q1',
    topics: ['Health', 'Time'],
  },
  {
    title:
      'A Hybrid CNN-LSTM Approach for Effective Denoising of EEG Signals Contaminated by EOG Artifacts',
    authors: 'Battulga Ulziisaikhan, Trong-Nghia Nguyen, Soo-Hyung Kim',
    venue:
      'Annual Conference of Korea Information Processing Society (ACK 2024), Vol. 31, No. 2, pp. 573–576',
    year: 2024,
    type: 'conference',
    url: 'https://www.manuscriptlink.com/society/kips/conference/ack2024/programBook/presentation/pdf/oral/KIPS_C2024B0140',
    topics: ['Bio'],
  },
  {
    title: 'Ensemble spatial and temporal vision transformer for action units detection',
    authors: 'Ngoc Tu Vu, Van-Thong Huynh, Trong-Nghia Nguyen, Soo-Hyung Kim',
    venue:
      'IEEE/CVF Conference on Computer Vision and Pattern Recognition Workshops (CVPRW), pp. 5770–5776',
    year: 2023,
    type: 'conference',
    url: 'https://ieeexplore.ieee.org/document/10208411',
    topics: ['Vision', 'Time'],
  },
  {
    title: 'A TabNet-Based System for Water Quality Prediction in Aquaculture',
    authors:
      'Trong-Nghia Nguyen, Soo Hyung Kim, Nhu-Tai Do, Thai-Thi Ngoc Hong, Hyung Jeong Yang, Guee Sang Lee',
    venue: 'Smart Media Journal, Vol. 11, No. 2, pp. 39–52',
    year: 2022,
    type: 'journal',
    url: 'https://scholar.kyobobook.co.kr/article/detail/4010028853746',
    doi: '10.30693/SMJ.2022.11.2.39',
    topics: ['Apps', 'Time'],
  },
  {
    title:
      'Deep learning-based model for rapid prediction of in-hospital clinical deterioration',
    authors: 'Trong-Nghia Nguyen, Bo-Gun Kho, Hyung-Jeong Yang, Soo-Hyung Kim',
    venue:
      '10th International Conference on Big Data Applications and Services (BIGDAS 2022), pp. 81–88',
    year: 2022,
    type: 'conference',
    topics: ['Health', 'Time'],
  },
  {
    title: 'Stress analysis based on feature-level late fusion',
    authors: 'Eun-Bin Choi, Hong-Hai Nguyen, Trong-Nghia Nguyen, Soo-Hyung Kim',
    venue: 'International Conference on Smart Media and Applications (SMA 2022), pp. 110–114',
    year: 2022,
    type: 'conference',
    url: 'https://manuscriptlink-society-file.s3-ap-northeast-1.amazonaws.com/kism/conference/sma2022fall/abs/0023F.pdf',
    topics: ['Bio', 'Health'],
  },
  {
    title: 'Deep Interpretable Learning for a Rapid Response System',
    authors:
      'Trong-Nghia Nguyen, Thanh-Hung Vo, Bo-Gun Kho, Guee-Sang Lee, Hyung-Jeong Yang, Soo-Hyung Kim',
    venue:
      'Korea Information Processing Society Conference (KIPS), pp. 805–807',
    year: 2021,
    type: 'conference',
    url: 'https://koreascience.or.kr/article/CFKO202133648994961.page',
    topics: ['Health', 'Time'],
  },
  {
    title:
      'How feature fusion can help to improve multi-shot person re-identification performance?',
    authors:
      'Thuy-Binh Nguyen, Trong-Nghia Nguyen, Hong-Quan Nguyen, Thi-Lan Le, Thi Thanh Thuy Pham',
    venue:
      'International Conference on Multimedia Analysis and Pattern Recognition (MAPR), pp. 1–6',
    year: 2020,
    type: 'conference',
    url: 'https://ieeexplore.ieee.org/document/9237782',
    topics: ['Vision'],
  },
];

export function publicationsByYear(type?: PubType | 'all') {
  const filtered =
    !type || type === 'all' ? publications : publications.filter((p) => p.type === type);
  const years = [...new Set(filtered.map((p) => p.year))].sort((a, b) => b - a);
  return years.map((year) => ({
    year,
    items: filtered.filter((p) => p.year === year),
  }));
}
