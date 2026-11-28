export const scholarUrl = "https://scholar.google.com/citations?user=IpR1QCoAAAAJ&hl=en"

export type Publication = {
  id: string
  title: string
  authors: string[]
  venue: string
  year: number
  date: string
  topics: string[]
  summary: string
  abstract: string
  links: { label: string; href: string }[]
  spotlight?: boolean
  equalContribution?: boolean
}

export const publications: Publication[] = [
  {
    "id": "monosemanticity",
    "title": "Revenge of Monosemanticity: Neuron Specialization as a New Form of Feature Learning in MLPs",
    "year": 2026,
    "topics": [
      "Interpretability",
      "Feature learning"
    ],
    "date": "2026-08-25",
    "authors": [
      "Amirhesam Abedsoltan",
      "Enric Boix-Adsera",
      "Fivos Kalogiannis",
      "Mikhail Belkin"
    ],
    "abstract": "In regression on clustered data, MLPs learn neurons that specialize in features for particular clusters. Many of these neurons activate mainly within their corresponding cluster, exhibiting monosemanticity. This produces multiple local representations and gives MLPs a provable data-efficiency advantage over methods that learn a single global representation.",
    "links": [
      {
        "label": "Paper",
        "href": "https://arxiv.org/abs/2608.24007"
      },
      {
        "label": "PDF",
        "href": "https://arxiv.org/pdf/2608.24007"
      }
    ],
    "venue": "Preprint",
    "summary": "Cluster-specific neurons give MLPs local representations and a provable advantage in data efficiency."
  },
  {
    "id": "on-policy-distillation",
    "title": "On-Policy Distillation of Language Models for Autonomous Vehicle Motion Planning",
    "authors": [
      "Amirhossein Afsharrad",
      "Amirhesam Abedsoltan",
      "Ahmadreza Moradipari",
      "Sanjay Lall"
    ],
    "venue": "CDC 2026",
    "year": 2026,
    "date": "2026-04-09",
    "topics": [
      "Language models",
      "Post-training"
    ],
    "summary": "On-policy distillation transfers motion-planning capabilities from a larger teacher to a smaller language model.",
    "abstract": "We study how to transfer motion-planning knowledge from a teacher language model to a smaller student. On-policy generalized knowledge distillation trains the student on its own generated outputs with token-level teacher feedback. On nuScenes, this approach outperforms a teacher-guided reinforcement-learning baseline and approaches the teacher’s performance with a model five times smaller.",
    "links": [
      {
        "label": "Paper",
        "href": "https://arxiv.org/abs/2604.07944"
      },
      {
        "label": "PDF",
        "href": "https://arxiv.org/pdf/2604.07944"
      }
    ]
  },
  {
    "id": "eigenpro4",
    "title": "Fast training of large kernel models with delayed projections",
    "year": 2025,
    "topics": [
      "Kernel methods",
      "Optimization"
    ],
    "date": "2024-11-25",
    "authors": [
      "Amirhesam Abedsoltan",
      "Siyuan Ma",
      "Parthe Pandit",
      "Mikhail Belkin"
    ],
    "abstract": "Classical kernel machines have historically faced significant challenges in scaling to large datasets and model sizes--a key ingredient that has driven the success of neural networks. In this paper, we present a new methodology for building kernel machines that can scale efficiently with both data size and model size. Our algorithm introduces delayed projections to Preconditioned Stochastic Gradient Descent (PSGD) allowing the training of much larger models than was previously feasible, pushing the practical limits of kernel-based learning. We validate our algorithm, EigenPro4, across multiple datasets, demonstrating drastic training speed up over the existing methods while maintaining comparable or better classification accuracy.",
    "venue": "NeurIPS 2025",
    "spotlight": true,
    "summary": "EigenPro4 scales kernel training through delayed projections in preconditioned stochastic gradient descent.",
    "links": [
      {
        "label": "Paper",
        "href": "https://arxiv.org/abs/2411.16658"
      },
      {
        "label": "PDF",
        "href": "https://arxiv.org/pdf/2411.16658"
      }
    ]
  },
  {
    "id": "task-generalization",
    "title": "Task Generalization With AutoRegressive Compositional Structure: Can Learning From D Tasks Generalize to Dᵀ Tasks?",
    "year": 2025,
    "topics": [
      "Language models",
      "Generalization"
    ],
    "date": "2025-07-13",
    "authors": [
      "Amirhesam Abedsoltan",
      "Huaqing Zhang",
      "Kaiyue Wen",
      "Hongzhou Lin",
      "Jingzhao Zhang",
      "Mikhail Belkin"
    ],
    "abstract": "Large language models (LLMs) exhibit remarkable task generalization, solving tasks they were never explicitly trained on with only a few demonstrations. This raises a fundamental question: When can learning from a small set of tasks generalize to a large task family? In this paper, we investigate task generalization through the lens of autoregressive compositional structure, where each task is a composition of T operations, and each operation is among a finite family of d subtasks. This yields a total class of size d^T. We first show that generalization to all d^T tasks is theoretically achievable by training on only Õ(d) tasks. Empirically, we demonstrate that Transformers achieve such exponential task generalization on sparse parity functions via In-context Learning (ICL) and chain-of-thought (CoT) reasoning. We further show generalization in arithmetic and translation, beyond parity functions.",
    "venue": "ICML 2025",
    "summary": "Compositional structure and chain-of-thought reasoning enable generalization to exponentially larger task families.",
    "links": [
      {
        "label": "Paper",
        "href": "https://proceedings.mlr.press/v267/abedsoltan25a.html"
      },
      {
        "label": "PDF",
        "href": "https://raw.githubusercontent.com/mlresearch/v267/main/assets/abedsoltan25a/abedsoltan25a.pdf"
      },
      {
        "label": "Code",
        "href": "https://github.com/ahabedsoltan/Task-Generalization-With-AutoRegressive-Compositional-Structure"
      }
    ]
  },
  {
    "id": "context-task-scaling",
    "title": "Context-Scaling versus Task-Scaling in In-Context Learning",
    "year": 2024,
    "topics": [
      "Language models",
      "Generalization"
    ],
    "date": "2024-10-16",
    "authors": [
      "Amirhesam Abedsoltan",
      "Adityanarayanan Radhakrishnan",
      "Jingfeng Wu",
      "Mikhail Belkin"
    ],
    "abstract": "Transformers exhibit In-Context Learning (ICL), where these models solve new tasks by using examples in the prompt without additional training. In our work, we identify and analyze two key components of ICL: (1) context-scaling, where model performance improves as the number of in-context examples increases and (2) task-scaling, where model performance improves as the number of pre-training tasks increases. While transformers are capable of both context-scaling and task-scaling, we empirically show that standard Multi-Layer Perceptrons (MLPs) with vectorized input are only capable of task-scaling. To understand how transformers are capable of context-scaling, we first propose a significantly simplified transformer architecture without key, query, value weights. We show that it performs ICL comparably to the original GPT-2 model in various statistical learning tasks including linear regression, teacher-student settings. Furthermore, a single block of our simplified transformer can be viewed as data dependent feature map followed by an MLP. This feature map on its own is a powerful predictor that is capable of context-scaling but is not capable of task-scaling. We show empirically that concatenating the output of this feature map with vectorized data as an input to MLPs enables both context-scaling and task-scaling. This finding provides a simple setting to study context and task-scaling for ICL.",
    "venue": "Preprint",
    "summary": "A simplified Transformer separates the mechanisms behind gains from more context and more training tasks.",
    "links": [
      {
        "label": "Paper",
        "href": "https://arxiv.org/abs/2410.12783"
      },
      {
        "label": "PDF",
        "href": "https://arxiv.org/pdf/2410.12783"
      }
    ]
  },
  {
    "id": "nystrom",
    "title": "On the Nyström approximation for preconditioning in kernel machines",
    "year": 2024,
    "topics": [
      "Kernel methods",
      "Optimization"
    ],
    "date": "2024-05-02",
    "authors": [
      "Amirhesam Abedsoltan",
      "Parthe Pandit",
      "Luis Rademacher",
      "Mikhail Belkin"
    ],
    "abstract": "Kernel methods are a popular class of nonlinear predictive models in machine learning. Scalable algorithms for learning kernel models need to be iterative in nature, but convergence can be slow due to poor conditioning. Spectral preconditioning is an important tool to speed-up the convergence of such iterative algorithms for training kernel models. However computing and storing a spectral preconditioner can be expensive which can lead to large computational and storage overheads, precluding the application of kernel methods to problems with large datasets. A Nystrom approximation of the spectral preconditioner is often cheaper to compute and store, and has demonstrated success in practical applications. In this paper we analyze the trade-offs of using such an approximated preconditioner. Specifically, we show that a sample of logarithmic size (as a function of the size of the dataset) enables the Nyström-based approximated preconditioner to accelerate gradient descent nearly as well as the exact preconditioner, while also reducing the computational and storage overheads.",
    "venue": "AISTATS 2024",
    "summary": "A small Nyström approximation can retain the acceleration benefits of spectral preconditioning.",
    "links": [
      {
        "label": "Paper",
        "href": "https://proceedings.mlr.press/v238/abedsoltan24a.html"
      },
      {
        "label": "PDF",
        "href": "https://proceedings.mlr.press/v238/abedsoltan24a/abedsoltan24a.pdf"
      }
    ]
  },
  {
    "id": "eigenpro3",
    "title": "Toward Large Kernel Models",
    "year": 2023,
    "topics": [
      "Kernel methods",
      "Optimization"
    ],
    "date": "2023-07-23",
    "authors": [
      "Amirhesam Abedsoltan",
      "Mikhail Belkin",
      "Parthe Pandit"
    ],
    "abstract": "Recent studies indicate that kernel machines can often perform similarly or better than deep neural networks (DNNs) on small datasets. The interest in kernel machines has been additionally bolstered by the discovery of their equivalence to wide neural networks in certain regimes. However, a key feature of DNNs is their ability to scale the model size and training data size independently, whereas in traditional kernel machines model size is tied to data size. Because of this coupling, scaling kernel machines to large data has been computationally challenging. In this paper, we provide a way forward for constructing large-scale general kernel models, which are a generalization of kernel machines that decouples the model and data, allowing training on large datasets. Specifically, we introduce EigenPro 3.0, an algorithm based on projected dual preconditioned SGD and show scaling to model and data sizes which have not been possible with existing kernel methods. We provide a PyTorch based implementation which can take advantage of multiple GPUs.",
    "venue": "ICML 2023",
    "summary": "EigenPro3 decouples model size from data size to train large kernel models efficiently.",
    "links": [
      {
        "label": "Paper",
        "href": "https://proceedings.mlr.press/v202/abedsoltan23a.html"
      },
      {
        "label": "PDF",
        "href": "https://proceedings.mlr.press/v202/abedsoltan23a/abedsoltan23a.pdf"
      },
      {
        "label": "Code",
        "href": "https://github.com/EigenPro/EigenPro3"
      }
    ]
  },
  {
    "id": "overfitting",
    "title": "Benign, Tempered, or Catastrophic: Toward a Refined Taxonomy of Overfitting",
    "year": 2022,
    "topics": [
      "Generalization",
      "Kernel methods"
    ],
    "date": "2022-12-06",
    "authors": [
      "Neil Mallinar",
      "James B. Simon",
      "Amirhesam Abedsoltan",
      "Parthe Pandit",
      "Mikhail Belkin",
      "Preetum Nakkiran"
    ],
    "abstract": "The practical success of overparameterized neural networks has motivated the recent scientific study of interpolating methods-- learning methods which are able fit their training data perfectly. Empirically, certain interpolating methods can fit noisy training data without catastrophically bad test performance, which defies standard intuitions from statistical learning theory. Aiming to explain this, a large body of recent work has studied benign overfitting, a behavior seen in certain asymptotic settings under which interpolating methods approach Bayes-optimality, even in the presence of noise. In this work, we argue that, while benign overfitting has been instructive to study, real interpolating methods like deep networks do not fit benignly. That is, noise in the train set leads to suboptimal generalization, suggesting that these methods fall in an intermediate regime between benign and catastrophic overfitting, in which asymptotic risk is neither Bayes-optimal nor unbounded, with the confounding effect of the noise being tempered but non-negligible. We call this behavior tempered overfitting. We first provide broad empirical evidence for our three-part taxonomy, demonstrating that deep neural networks and kernel machines fit to noisy data can be reasonably well classified as benign, tempered, or catastrophic. We then specialize to kernel (ridge) regression (KR), obtaining conditions on the ridge parameter and kernel eigenspectrum under which KR exhibits each of the three behaviors, demonstrating the consequences for KR with common kernels and trained neural networks of infinite width using experiments on natural and synthetic datasets.",
    "venue": "NeurIPS 2022",
    "summary": "A taxonomy of interpolation that distinguishes benign, tempered, and catastrophic overfitting.",
    "links": [
      {
        "label": "Paper",
        "href": "https://proceedings.neurips.cc/paper_files/paper/2022/hash/08342dc6ab69f23167b4123086ad4d38-Abstract-Conference.html"
      }
    ]
  },
  {
    "id": "rfm-uncertainty",
    "title": "Uncertainty estimation with recursive feature machines",
    "year": 2024,
    "topics": [
      "Kernel methods",
      "Feature learning"
    ],
    "date": "2024-07-15",
    "authors": [
      "Daniel Gedon*",
      "Amirhesam Abedsoltan*",
      "Thomas B. Schön",
      "Mikhail Belkin"
    ],
    "abstract": "In conventional regression analysis, predictions are typically represented as point estimates derived from covariates. The Gaussian Process (GP) offer a kernel-based framework that predicts and additionally quantifies associated uncertainties. However, kernel-based methods often underperform ensemble-based decision tree approaches in regression tasks involving tabular and categorical data. Recently, Recursive Feature Machines (RFMs) were proposed as a novel feature-learning kernel which strengthens the capabilities of kernel machines. In this study, we harness the power RFMs in a probabilistic GP-based approach to enhance uncertainty estimation through feature extraction within kernel methods. We employ this learned kernel for in-depth uncertainty analysis. On tabular datasets, our RFM-based method surpasses other leading uncertainty estimation techniques, including NGBoost and CatBoost-ensemble. Additionally, when assessing out-of-distribution performance, we found that boosting-based methods are surpassed by our RFM-based approach.",
    "venue": "UAI 2024",
    "equalContribution": true,
    "summary": "Learned kernel features improve uncertainty estimation on tabular and out-of-distribution data.",
    "links": [
      {
        "label": "Paper",
        "href": "https://proceedings.mlr.press/v244/gedon24a.html"
      },
      {
        "label": "PDF",
        "href": "https://proceedings.mlr.press/v244/gedon24a/gedon24a.pdf"
      },
      {
        "label": "Code",
        "href": "https://github.com/dgedon/rfm_uncertainty"
      }
    ]
  },
  {
    "id": "clean-priority",
    "title": "On emergence of clean-priority learning in early stopped neural networks",
    "year": 2023,
    "topics": [
      "Generalization",
      "Optimization"
    ],
    "date": "2023-06-05",
    "authors": [
      "Chaoyue Liu*",
      "Amirhesam Abedsoltan*",
      "Mikhail Belkin"
    ],
    "abstract": "When random label noise is added to a training dataset, the prediction error of a neural network on a label-noise-free test dataset initially improves during early training but eventually deteriorates, following a U-shaped dependence on training time. This behaviour is believed to be a result of neural networks learning the pattern of clean data first and fitting the noise later in the training, a phenomenon that we refer to as clean-priority learning. In this study, we aim to explore the learning dynamics underlying this phenomenon. We theoretically demonstrate that, in the early stage of training, the update direction of gradient descent is determined by the clean subset of training data, leaving the noisy subset has minimal to no impact, resulting in a prioritization of clean learning. Moreover, we show both theoretically and experimentally, as the clean-priority learning goes on, the dominance of the gradients of clean samples over those of noisy samples diminishes, and finally results in a termination of the clean-priority learning and fitting of the noisy samples.",
    "venue": "Preprint",
    "equalContribution": true,
    "summary": "Explaining why neural networks learn clean examples before fitting label noise.",
    "links": [
      {
        "label": "Paper",
        "href": "https://arxiv.org/abs/2306.02533"
      },
      {
        "label": "PDF",
        "href": "https://arxiv.org/pdf/2306.02533"
      }
    ]
  },
  {
    "id": "rfm-ard",
    "title": "On Feature Learning of Recursive Feature Machines and Automatic Relevance Determination",
    "year": 2023,
    "topics": [
      "Kernel methods",
      "Feature learning"
    ],
    "date": "2023-09-18",
    "authors": [
      "Daniel Gedon",
      "Amirhesam Abedsoltan",
      "Thomas B. Schön",
      "Mikhail Belkin"
    ],
    "abstract": "Feature learning is a crucial element for the performance of machine learning models. Recently, the exploration of feature learning in the context of kernel methods has led to the introduction of Recursive Feature Machines (RFMs). In this work, we connect diagonal RFMs to Automatic Relevance Determination (ARD) from the Gaussian process literature. We demonstrate that diagonal RFMs, similar to ARD, serve as a weighted covariate selection technique. However, they are trained using different paradigms: RFMs use recursive iterations of the so-called Average Gradient Outer Product, while ARD employs maximum likelihood estimation. Our experiments show that while the learned features in both models correlate highly across various tabular datasets, this correlation is lower for other datasets. Furthermore, we demonstrate that the RFM effectively captures correlation between covariates, and we present instances where the RFM outperforms both ARD and diagonal RFM.",
    "venue": "UniReps Workshop, NeurIPS 2023",
    "summary": "Connecting feature learning in Recursive Feature Machines to automatic relevance determination.",
    "links": [
      {
        "label": "Paper",
        "href": "https://openreview.net/forum?id=I9dkBah6Z9"
      },
      {
        "label": "PDF",
        "href": "https://openreview.net/pdf?id=I9dkBah6Z9"
      }
    ]
  }
]

export const newsItems = [
  {
    "date": "2026-08",
    "label": "Aug 2026",
    "title": "Revenge of Monosemanticity",
    "text": "New preprint on neuron specialization, local feature learning, and the data-efficiency benefits of monosemanticity.",
    "href": "https://arxiv.org/abs/2608.24007"
  },
  {
    "date": "2026-04",
    "label": "Apr 2026",
    "title": "On-policy distillation for motion planning",
    "text": "New work on transferring the capabilities of a larger language model to a smaller student. CDC 2026.",
    "href": "https://arxiv.org/abs/2604.07944"
  },
  {
    "date": "2025-09",
    "label": "Sep 2025",
    "title": "NeurIPS Spotlight",
    "text": "Fast Training of Large Kernel Models with Delayed Projections was selected as a Spotlight at NeurIPS 2025.",
    "href": "https://arxiv.org/abs/2411.16658"
  },
  {
    "date": "2025-08",
    "label": "Aug 2025",
    "title": "Task generalization at ICML",
    "text": "Our paper studies how learning a small set of tasks can generalize to an exponentially larger task family.",
    "href": "https://proceedings.mlr.press/v267/abedsoltan25a.html"
  },
  {
    "date": "2025-06",
    "label": "Summer 2025",
    "title": "AI research at Figma",
    "text": "I worked on agentic AI systems for end-to-end webpage design during my research internship.",
    "href": null
  }
]

export const researchDirections = [
  {
    "title": "Interpretable representations",
    "text": "Why do individual neurons develop coherent roles? I study how cluster structure in data gives rise to neuron specialization and monosemanticity, from tractable MLPs to ongoing work on LLMs.",
    "href": "https://arxiv.org/abs/2608.24007",
    "linkLabel": "Neuron specialization"
  },
  {
    "title": "Post-training & model behavior",
    "text": "How do fine-tuning, distillation, and reinforcement learning change a model’s internal mechanisms and behavior? My goal is to understand these changes and investigate their implications for reliable alignment.",
    "href": "https://arxiv.org/abs/2604.07944",
    "linkLabel": "On-policy distillation"
  },
  {
    "title": "Learning & generalization",
    "text": "What enables models to learn useful features and solve unfamiliar tasks? My earlier work connects task generalization and in-context learning with feature learning and scalable kernel optimization.",
    "href": "https://proceedings.mlr.press/v267/abedsoltan25a.html",
    "linkLabel": "Task generalization"
  }
]
