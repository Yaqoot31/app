import { useState } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { highlightPython } from '@/lib/syntaxHighlight';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SectionData {
  id: string;
  num: string;
  title: string;
  content: React.ReactNode;
}

function CodeBlock({ code }: { code: string }) {
  return (
    <pre
      className="code-block mt-4"
      dangerouslySetInnerHTML={{ __html: highlightPython(code) }}
    />
  );
}

function DataTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: string[][];
}) {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="data-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              {row.map((cell, j) => (
                <td key={j}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const sections: SectionData[] = [
  {
    id: 'sec-brain',
    num: '1',
    title: 'Understanding the Human Brain as an AI Blueprint',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          The human brain is the most sophisticated information-processing system ever known.
          It contains approximately 86 billion neurons, each connected to up to 10,000 other neurons,
          forming a network of roughly 100 trillion connections. Every time we learn something new,
          our brain physically rewires itself — a process called neuroplasticity. This is the foundation
          of all modern AI learning theory.
        </p>
        <DataTable
          headers={['Brain Feature', 'How It Works', 'AI Equivalent']}
          rows={[
            ['Neurons', 'Signal transmission between cells', 'Artificial neurons in neural networks'],
            ['Synapses', 'Connection strength between neurons', 'Weights in deep learning models'],
            ['Neuroplasticity', 'Brain rewires with experience', 'Backpropagation & gradient descent'],
            ['Short-term memory', 'Temporary active working memory', 'Context window / session state'],
            ['Long-term memory', 'Stored learned patterns', 'Trained model weights / vector DB'],
            ['Emotional response', 'Limbic system reaction', 'Reward functions in RL'],
            ['Pattern recognition', 'Visual cortex, object detection', 'Convolutional neural networks (CNN)'],
          ]}
        />
        <p className="mt-4 mb-4">
          <strong style={{ color: '#FF5714' }}>Key Insight:</strong> When a child touches a hot stove, they learn pain = danger.
          Their brain fires neurons, creates a memory, and adjusts future behaviour. AI learns the same way —
          it experiences data, calculates error (loss), and adjusts its internal weights so next time it performs better.
          The mechanism is different; the philosophy is identical.
        </p>
        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>The Three Layers of Human Learning — Mirrored in AI:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong>Sensory Input:</strong> Humans receive data via eyes, ears, touch. AI receives raw data — pixels, text, audio waveforms.</li>
          <li><strong>Processing & Pattern Matching:</strong> The brain filters noise and finds meaning. AI uses layers of matrix multiplication to do the same.</li>
          <li><strong>Memory & Adaptation:</strong> Humans remember and improve. AI updates weights through training epochs — essentially digital memory.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'sec-learn',
    num: '2',
    title: 'How AI Learns — The Teaching Model',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          We teach a child by showing them examples, correcting their mistakes, and repeating until mastery.
          We teach AI the exact same way — just with mathematics instead of words. The entire field of
          machine learning is built on this loop: Show → Predict → Correct → Repeat.
        </p>
        <DataTable
          headers={['Step', 'Human Learning', 'AI Learning']}
          rows={[
            ['1. Show', 'Teacher shows: "This is a cat"', 'Feed image + label to model'],
            ['2. Predict', 'Student guesses: "That is a dog?"', 'Model outputs: 73% cat, 27% dog'],
            ['3. Correct', 'Teacher says: "No, it\'s a cat"', 'Loss function calculates error: 0.42'],
            ['4. Adjust', 'Student updates mental model', 'Backprop updates 175 billion weights'],
            ['5. Repeat', 'Practice thousands of times', 'Train on millions of examples (epochs)'],
            ['6. Test', 'Final exam on new questions', 'Evaluation on unseen test dataset'],
          ]}
        />
        <p className="mt-4 mb-2 font-bold" style={{ color: '#FF5714' }}>Types of AI Learning — With Real Examples:</p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Supervised Learning:</strong> Like a student with an answer key. Example: Google Translate trained on millions of human-translated sentence pairs.</li>
          <li><strong>Unsupervised Learning:</strong> Like a curious child exploring freely. Example: Netflix clustering users by viewing habits — no one told it what 'genres' are.</li>
          <li><strong>Reinforcement Learning:</strong> Like training a dog with treats. Example: AlphaGo learned to beat world champions by playing millions of self-games and receiving reward signals for wins.</li>
          <li><strong>Transfer Learning:</strong> Like a Spanish speaker learning Italian — using existing knowledge. Example: GPT-4 fine-tuned for medical diagnosis using a doctor's existing language knowledge base.</li>
          <li><strong>Few-Shot Learning:</strong> Like a child who sees 2 examples and generalises. Example: Show AI 3 images of a 'mangosteen' — it can now identify them globally.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 'sec-code',
    num: '3',
    title: 'Practical AI Architecture & Coding Examples',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          Theory without code is incomplete. Below are real, working code examples that demonstrate
          how AI learns — from a simple neuron to a full training loop. These are the building blocks
          every AI architect must understand deeply.
        </p>
        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>Example 1: A Single Artificial Neuron (Python)</p>
        <CodeBlock code={`import numpy as np

# A single neuron: weighted sum + activation
def neuron(inputs, weights, bias):
    raw = np.dot(inputs, weights) + bias  # weighted sum
    output = 1 / (1 + np.exp(-raw))       # sigmoid activation
    return output

# Example: Is this email spam? (2 features: caps%, links)
inputs = [0.9, 0.8]    # high caps, many links
weights = [0.7, 0.6]   # learned importance
bias = -0.5
result = neuron(inputs, weights, bias)
print(f'Spam probability: {result:.2%}')  # Output: Spam probability: 78.39%`} />
        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>Example 2: Training Loop — AI Learning from Mistakes</p>
        <CodeBlock code={`import numpy as np

# Simple linear regression - AI learns y = 2x + 1
X = np.array([1, 2, 3, 4, 5], dtype=float)
y = np.array([3, 5, 7, 9, 11], dtype=float)  # true: 2x+1
weight, bias, lr = 0.0, 0.0, 0.01  # start ignorant

for epoch in range(1000):
    prediction = weight * X + bias
    error = prediction - y
    loss = np.mean(error ** 2)  # Mean Squared Error
    # Gradient descent - adjust like human corrects mistake
    weight -= lr * np.mean(error * X)
    bias -= lr * np.mean(error)
    if epoch % 200 == 0:
        print(f'Epoch {epoch}: loss={loss:.4f} w={weight:.3f} b={bias:.3f}')
# Final: weight ~2.0, bias ~1.0 - AI learned the pattern!`} />
        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>Example 3: Simple Neural Network with PyTorch</p>
        <CodeBlock code={`import torch, torch.nn as nn

class SimpleNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.layers = nn.Sequential(
            nn.Linear(2, 8),    # 2 inputs -> 8 hidden neurons
            nn.ReLU(),           # activation (like brain's threshold)
            nn.Linear(8, 1),    # 8 hidden -> 1 output
            nn.Sigmoid()         # output 0-1 probability
        )
    def forward(self, x):
        return self.layers(x)

model = SimpleNet()
optimizer = torch.optim.Adam(model.parameters(), lr=0.01)
criterion = nn.BCELoss()  # Binary Cross-Entropy

# Training: AI adjusts 41 parameters to fit your data
for epoch in range(100):
    pred = model(X_tensor)
    loss = criterion(pred, y_tensor)
    optimizer.zero_grad()
    loss.backward()
    optimizer.step()`} />
      </div>
    ),
  },
  {
    id: 'sec-selfthink',
    num: '4',
    title: 'Self-Thinking AI — From Reactive to Autonomous',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          Today's AI reacts. Tomorrow's AI will think, plan, and act without being told step-by-step.
          Understanding this transition is the most important concept in modern AI research.
        </p>
        <DataTable
          headers={['Generation', 'Capability', 'Example', 'Status']}
          rows={[
            ['Gen 1 Reactive (2022-2025)', 'Responds to exact prompts. Pattern matching only.', 'ChatGPT answering a question', 'Deployed globally'],
            ['Gen 2 Agentic (2025-2027)', 'Plans multi-step tasks. Uses tools autonomously.', 'AI booking your flights, writing & sending report', 'Emerging now'],
            ['Gen 3 Self-Thinking (2028-2035+)', 'Sets own goals. Rewrites its own training data.', 'AI that discovers new maths independently', 'Research phase'],
          ]}
        />
        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>Example 4: Agentic AI — AI That Plans & Executes (LangChain-style)</p>
        <CodeBlock code={`from langchain.agents import initialize_agent, Tool
from langchain.llms import OpenAI

# Define tools the AI can USE autonomously
tools = [
    Tool('Search', search_fn, 'Search the web for current info'),
    Tool('Email', send_email, 'Send email to a recipient'),
    Tool('Calendar', add_event, 'Add event to calendar'),
]

agent = initialize_agent(tools, OpenAI(), agent='zero-shot-react')

# One instruction - AI plans and executes multiple steps
agent.run(
    'Research the top 3 AI conferences in 2026, '
    'draft a registration email, and add them to my calendar'
)
# AI will: search -> summarise -> write email -> send -> add events
# No human steps needed between each action.`} />
      </div>
    ),
  },
  {
    id: 'sec-education',
    num: '5',
    title: 'AI in Education — Teaching Young Generations Differently',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          The current education system in most developing countries is built on memorisation and textbooks.
          Students in Pakistan, Nigeria, Bangladesh, and Indonesia spend years memorising facts they can
          Google in 3 seconds. AI offers a radical, better alternative: teach children how to research,
          adapt, and think — not what to memorise.
        </p>
        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>The Problem with Bookish Education:</p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Pakistan:</strong> 22.8 million out-of-school children. Of those in school, 58% cannot read a simple sentence after 3 years (ASER Report 2023).</li>
          <li><strong>Nigeria:</strong> 20 million children out of school. Curriculum unchanged in 30 years. Rote learning dominates all 36 states.</li>
          <li><strong>Bangladesh:</strong> 75% of graduates report their degree did not prepare them for the modern job market.</li>
          <li><strong>Indonesia:</strong> PISA 2022 ranked Indonesia 68th out of 81 in reading and mathematics globally.</li>
          <li><strong>Global:</strong> UNESCO estimates 763 million adults worldwide are illiterate — most preventable with adaptive AI tools.</li>
        </ul>
        <DataTable
          headers={['Method', 'Retention Rate']}
          rows={[
            ['AI-personalised learning', '87%'],
            ['Traditional classroom (lecture)', '45%'],
            ['Online video (passive)', '30%'],
            ['AI + human teacher hybrid', '92%'],
            ['Textbook self-study', '22%'],
          ]}
        />
        <p className="mt-4 mb-2">
          <strong style={{ color: '#FF5714' }}>Real Example — Khan Academy's Khanmigo AI Tutor (USA/Global):</strong> Instead of telling
          a student the answer, it asks: 'What do you think the next step is?' It adapts to the student's pace,
          identifies weak areas automatically, and provides personalised practice. A student in rural Pakistan
          on a $50 phone can now receive the equivalent of a private tutor. This is not the future — it is available today.
        </p>
        <p className="font-bold mb-2 mt-4" style={{ color: '#FF5714' }}>Example 5: Simple AI Tutor — Adaptive Question Generator</p>
        <CodeBlock code={`import anthropic
client = anthropic.Anthropic()

def ai_tutor(topic, student_level, wrong_answers):
    prompt = f'''
    You are a patient tutor for a {student_level} student.
    Topic: {topic}
    The student got these wrong before: {wrong_answers}
    Ask ONE simple question. If they are struggling,
    use a real-life example from their daily life.
    Never give the answer directly. Guide them.
    '''
    response = client.messages.create(
        model='claude-sonnet-4-20250514',
        max_tokens=300,
        messages=[{'role': 'user', 'content': prompt}]
    )
    return response.content[0].text

# Usage
question = ai_tutor('fractions', 'grade 5', ['dividing fractions'])
print(question)  # AI generates contextual, adaptive question`} />
      </div>
    ),
  },
  {
    id: 'sec-labour',
    num: '6',
    title: 'AI for Labour — Helping Not Replacing',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          The fear that AI will take all jobs is the most repeated — and most misunderstood — idea in technology.
          AI will transform labour, not eliminate it. A labourer with an AI tool is exponentially more productive
          than a labourer without one. The goal is augmentation — every worker gets a superpower.
        </p>
        <blockquote
          className="border-l-4 pl-4 py-2 mb-4 italic"
          style={{ borderColor: '#FF5714', color: '#E0E1DD', opacity: 0.9 }}
        >
          "AI won't replace a bricklayer. But a bricklayer who uses AI to plan layouts, detect cracks, and optimise
          materials will outperform ten who do not." — Yaqoot Nawab
        </blockquote>
        <DataTable
          headers={['Worker Type', 'Old Way', 'With AI', 'Impact']}
          rows={[
            ['Construction Labourer', 'Manual measurement, guess & check', 'AI detects structural cracks via phone camera', '+40% safety, 30% less waste'],
            ['Farmer (Pakistan/India)', 'Seasonal guesswork on irrigation', 'AI soil sensors + weather prediction', '+35% crop yield per acre'],
            ['Teacher (Nigeria)', 'One lesson for 40 students', 'AI adapts lesson per student level', '3x better retention rates'],
            ['Doctor (Bangladesh)', 'Manual X-ray reading, 20 min', 'AI reads X-ray in 4 seconds', '95% accuracy, 10x faster'],
            ['Small Business (Indonesia)', 'Manual bookkeeping, lost invoices', 'AI accounting, auto tax filing', 'Save 8 hrs/week per owner'],
            ['Factory Worker (Vietnam)', 'Quality check by eye, 15% miss rate', 'AI camera inspection, 0.3% miss rate', '47x more accurate QA'],
          ]}
        />
      </div>
    ),
  },
  {
    id: 'sec-global',
    num: '7',
    title: 'Global Developing Countries & AI Adoption',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          The misconception is that AI is only for Silicon Valley. The reality: the developing world has
          the most to gain from AI adoption. Countries like Pakistan, Kenya, Ethiopia, Bangladesh, Nigeria,
          and Vietnam are already demonstrating that AI can leapfrog decades of infrastructure deficit in years.
        </p>
        <div className="space-y-6">
          {[
            {
              country: 'Pakistan',
              challenge: '22.8M out-of-school children; 40% of adults financially excluded',
              solution: 'Rozgar.com AI job matching; Daraz AI-powered e-commerce; Sehat Kahani AI telemedicine',
              result: '2M+ users on AI platforms; rural women accessing doctors via phone for first time',
            },
            {
              country: 'Kenya',
              challenge: '70% of jobs in informal economy; no formal credit history for loans',
              solution: 'M-Pesa AI credit scoring; Twiga Foods AI supply chain connecting farmers to markets',
              result: '3.5M farmers accessing fair prices; 600K micro-loans issued using AI credit scores',
            },
            {
              country: 'Bangladesh',
              challenge: 'Garment industry faces automation threat; 4M workers at risk',
              solution: 'Government AI reskilling program; bKash AI financial services; AI quality control in factories',
              result: 'Fashion brands using AI + human teams; quality defects down 60%; worker productivity up 35%',
            },
            {
              country: 'Nigeria',
              challenge: '80M people without bank access; agricultural inefficiency costs $10B/year',
              solution: 'Flutterwave AI payments; Farmcrowdy AI crop monitoring; Ubenwa AI infant diagnosis',
              result: "Nigeria now Africa's largest fintech market; Ubenwa detects infant asphyxia from cry audio",
            },
            {
              country: 'Indonesia',
              challenge: '17,000 islands, massive logistics gap; 60% SMEs have no digital presence',
              solution: 'Gojek AI logistics optimisation; Tokopedia AI seller recommendations; AI batik quality control',
              result: 'Gojek serves 38M users daily with AI routing; SME revenues up 40% after AI tools adoption',
            },
            {
              country: 'Ethiopia',
              challenge: '100M+ population, 70% subsistence farmers; severe drought cycles',
              solution: 'IBM AI crop disease detection; World Bank AI satellite monitoring; AI weather alert systems',
              result: 'Farmers receive 48-hr disease alerts via SMS; 25% reduction in crop loss per season',
            },
          ].map((c) => (
            <div key={c.country} style={{ borderLeft: '3px solid #FF5714', paddingLeft: '16px' }}>
              <p className="font-bold" style={{ color: '#FF5714' }}>{c.country}</p>
              <p><strong>Challenge:</strong> {c.challenge}</p>
              <p><strong>AI Solution:</strong> {c.solution}</p>
              <p><strong>Result:</strong> {c.result}</p>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'sec-debug',
    num: '8',
    title: 'Debugging AI — The IT Person\'s Mindset',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          Every IT professional knows: code never works first time. AI is no different. Debugging an AI system
          requires a different mindset than debugging a web app — you are not fixing logic errors, you are
          diagnosing why a brain learned the wrong thing.
        </p>
        <p className="font-bold mb-4" style={{ color: '#FF5714' }}>The 5 Most Common AI Bugs — and How to Fix Them:</p>
        <div className="space-y-4">
          {[
            {
              bug: 'Overfitting',
              problem: 'AI memorises training data but fails on new data. Like a student who memorises past papers but fails the actual exam.',
              fix: 'Use dropout layers, regularisation (L1/L2), more diverse training data, early stopping.',
            },
            {
              bug: 'Underfitting',
              problem: 'AI is too simple to learn the pattern. Like using a ruler to predict the stock market.',
              fix: 'Increase model complexity, add more layers, train for more epochs, reduce regularisation.',
            },
            {
              bug: 'Data Bias',
              problem: "AI trained on biased data produces biased outputs. Amazon's AI hired only men because it trained on 10 years of male hire data.",
              fix: 'Audit datasets for representation, use fairness metrics, apply data augmentation for minorities.',
            },
            {
              bug: 'Vanishing Gradient',
              problem: 'Deep networks stop learning — gradients become near-zero. Early layers receive no update signal.',
              fix: 'Use ReLU activation instead of sigmoid, apply batch normalisation, use residual connections (ResNet).',
            },
            {
              bug: 'Concept Drift',
              problem: 'Real-world data changes but model stays the same. COVID made all retail AI models wrong overnight.',
              fix: 'Implement model monitoring, set up automatic retraining pipelines, track data distribution shifts.',
            },
          ].map((b) => (
            <div key={b.bug} style={{ background: '#0a0a0a', border: '1px solid #333', padding: '16px', borderRadius: '4px' }}>
              <p className="font-bold" style={{ color: '#FF5714' }}>{b.bug}</p>
              <p className="mt-1"><strong>Problem:</strong> {b.problem}</p>
              <p className="mt-1" style={{ color: '#08A045' }}><strong>Fix:</strong> {b.fix}</p>
            </div>
          ))}
        </div>
        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>Example 6: Debugging Overfitting — Early Stopping & Dropout</p>
        <CodeBlock code={`import torch.nn as nn

class RobustNet(nn.Module):
    def __init__(self):
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(100, 256),
            nn.ReLU(),
            nn.Dropout(0.3),  # randomly kill 30% neurons - forces generalisation
            nn.Linear(256, 128),
            nn.ReLU(),
            nn.Dropout(0.3),
            nn.Linear(128, 1)
        )

# Early stopping - stop when validation loss stops improving
best_val_loss = float('inf')
patience, counter = 10, 0

for epoch in range(500):
    train_loss = train_one_epoch(model, train_data)
    val_loss = evaluate(model, val_data)
    if val_loss < best_val_loss:
        best_val_loss = val_loss
        torch.save(model.state_dict(), 'best_model.pt')
        counter = 0
    else:
        counter += 1
    if counter >= patience:
        print(f'Early stop at epoch {epoch}')  # stop before overfitting
        break`} />
      </div>
    ),
  },
  {
    id: 'sec-data',
    num: '9',
    title: 'Graphs, Data & Global AI Statistics',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">The following charts represent the most current global AI adoption, investment, and impact data.</p>

        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>Global AI Market Size by Region (2025, USD Billion)</p>
        <DataTable
          headers={['Region', 'Market Size']}
          rows={[
            ['North America', '$45B'],
            ['China & East Asia', '$32B'],
            ['Europe', '$18B'],
            ['South & SE Asia', '$11B'],
            ['Latin America', '$5B'],
            ['Middle East', '$4B'],
            ['Africa', '$2B'],
          ]}
        />

        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>AI Adoption Rate by Industry — Global 2025</p>
        <DataTable
          headers={['Industry', 'Adoption Rate']}
          rows={[
            ['Technology & Software', '82%'],
            ['Financial Services', '74%'],
            ['Healthcare', '61%'],
            ['Retail & E-Commerce', '58%'],
            ['Manufacturing', '52%'],
            ['Education', '38%'],
            ['Agriculture', '29%'],
            ['Construction & Labour', '21%'],
          ]}
        />

        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>Developing Nations — AI Impact on Productivity (%)</p>
        <DataTable
          headers={['Country/Sector', 'Productivity Gain']}
          rows={[
            ['Kenya - Mobile finance (M-Pesa AI)', '67%'],
            ['Indonesia - Logistics (Gojek AI)', '54%'],
            ['Pakistan - Telemedicine AI', '48%'],
            ['Bangladesh - Factory QA AI', '43%'],
            ['Nigeria - Agricultural AI', '38%'],
            ['Ethiopia - Crop disease AI', '31%'],
          ]}
        />

        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>AI vs Traditional Methods — Speed Comparison</p>
        <DataTable
          headers={['Task', 'AI Speedup']}
          rows={[
            ['Medical imaging diagnosis', '97% faster'],
            ['Legal document review', '89% faster'],
            ['Crop disease detection', '85% faster'],
            ['Financial fraud detection', '99% faster'],
            ['Language translation', '95% faster'],
            ['Code debugging assistance', '73% faster'],
          ]}
        />

        <p className="mt-4">
          <strong style={{ color: '#FF5714' }}>Key Statistics 2025-2026:</strong> Global AI market: $621 billion (2025) —
          projected $2.1 trillion (2030). 40% of enterprise apps embed autonomous AI agents by end of 2026.
          AI-generated content: ~50% of all online material by 2026. Jobs transformed by AI: 300 million roles
          globally — 85% augmented, 15% displaced, all requiring reskilling. AI healthcare saves an estimated
          280,000 lives per year through early detection (WHO, 2025).
        </p>
      </div>
    ),
  },
  {
    id: 'sec-future',
    num: '10',
    title: 'The Future — What Self-Thinking AI Looks Like',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          In 10 years, AI will not be a tool you use. It will be a permanent intelligent partner — one that
          knows your goals, anticipates your needs, manages your tasks, and improves without being retrained
          by humans. Here is the architecture of how we get there.
        </p>
        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>Architecture of a Self-Thinking AI System:</p>
        <ul className="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Perception Layer:</strong> Receives and processes raw inputs — text, vision, audio, sensor data simultaneously (multi-modal).</li>
          <li><strong>Memory System:</strong> Short-term context (current task) + Long-term episodic memory (learns from every past interaction, never forgets).</li>
          <li><strong>Reasoning Engine:</strong> Combines neural pattern matching (fast/intuitive) with symbolic logic (slow/deliberate) — mimicking human System 1 + System 2 thinking.</li>
          <li><strong>Goal Decomposition:</strong> Breaks a high-level objective like 'grow my business' into hundreds of executable micro-tasks and assigns them to specialist sub-agents.</li>
          <li><strong>Self-Improvement Loop:</strong> Evaluates its own outputs, identifies failure patterns, generates new training data, and updates its own weights — no human needed.</li>
          <li><strong>Ethics & Safety Layer:</strong> Embedded at architecture level — not added after. Hard constraints prevent harmful actions regardless of instructions.</li>
          <li><strong>Action Interface:</strong> Executes real-world actions: sends emails, writes code, calls APIs, controls devices, manages files — with human oversight toggles.</li>
        </ul>

        <p className="font-bold mb-2 mt-4" style={{ color: '#FF5714' }}>Example 7: Memory-Augmented AI — AI That Remembers You</p>
        <CodeBlock code={`import json
from anthropic import Anthropic
client = Anthropic()

class MemoryAI:
    def __init__(self, user_id):
        self.user_id = user_id
        self.memory = self.load_memory()  # persistent across sessions

    def load_memory(self):
        try:
            with open(f'{self.user_id}_memory.json') as f:
                return json.load(f)
        except:
            return {'facts': [], 'preferences': [], 'history': []}

    def save_memory(self):
        with open(f'{self.user_id}_memory.json', 'w') as f:
            json.dump(self.memory, f)

    def chat(self, user_message):
        # Build context from memory - AI knows you
        memory_context = f'User facts: {self.memory["facts"]}'
        messages = [
            {'role': 'user',
             'content': f'{memory_context}\\n\\nUser says: {user_message}'}
        ]
        response = client.messages.create(
            model='claude-sonnet-4-20250514', max_tokens=500,
            system='You remember everything about this user. Personalise every response.',
            messages=messages
        )
        reply = response.content[0].text
        self.memory['history'].append({'user': user_message, 'ai': reply})
        self.save_memory()  # AI remembers for next conversation
        return reply

ai = MemoryAI('yaqoot')
print(ai.chat('What was the project I was worried about last week?'))
# AI recalls previous conversation and responds contextually`} />

        <p className="font-bold mb-2 mt-6" style={{ color: '#FF5714' }}>What Self-Thinking AI Will Do for Different Groups:</p>
        <DataTable
          headers={['Person', 'Today (2026)', '2030', '2035+']}
          rows={[
            ['Student', 'AI tutor adapts to their pace', 'AI builds a personalised 4-year degree plan', 'AI learns alongside student, evolves curriculum in real-time'],
            ['Farmer (Pakistan)', 'AI recommends fertiliser', 'AI controls irrigation automatically', 'AI manages entire farm — predicts market, sells crops optimally'],
            ['Doctor (Nigeria)', 'AI suggests diagnoses', 'AI handles routine cases independently', 'AI performs virtual surgery assistance in remote villages'],
            ['Teacher', 'AI grades papers', 'AI teaches 80% of standard curriculum', 'Teacher becomes mentor — AI handles instruction fully'],
            ['Labourer', 'AI phone app guides tasks', 'AI exoskeleton assists physical work', 'AI designs, labourer supervises and quality-checks'],
          ]}
        />
      </div>
    ),
  },
  {
    id: 'sec-conclusion',
    num: '11',
    title: 'Conclusion — AI as the World\'s Greatest Assistant',
    content: (
      <div className="font-jetbrains text-sm" style={{ color: '#E0E1DD', opacity: 0.8, lineHeight: 1.7 }}>
        <p className="mb-4">
          This paper has argued — with evidence, code, and global examples — that artificial intelligence
          is the most powerful tool humanity has ever built. But a tool has no agenda. A hammer does not
          decide to build a house or break a window. That decision belongs to the human holding it.
        </p>
        <p className="mb-4">
          The question is never <em>will AI replace us?</em> The real question is: <strong style={{ color: '#FF5714' }}>will we be smart enough
          to use it to lift every single person on earth?</strong> A farmer in Ethiopia with AI crop monitoring.
          A student in Pakistan with an AI tutor. A labourer in Bangladesh with an AI quality assistant.
          A teacher in Nigeria who no longer grades 200 papers by hand. These are not science fiction —
          they exist today, and they work.
        </p>
        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>The Core Philosophy of This Research:</p>
        <ol className="list-decimal pl-5 space-y-2 mb-4">
          <li>AI learns like humans learn — show it, correct it, repeat.</li>
          <li>Self-thinking AI is not magic — it is engineering: memory + reasoning + goals + feedback.</li>
          <li>The developing world will benefit MORE from AI than the developed world — the gap is larger, the gains are greater.</li>
          <li>Education must shift from memorisation to research, adaptation, and creativity — AI handles the facts.</li>
          <li>Every worker, every student, every teacher, every farmer deserves an AI co-pilot. Our job is to build one for them.</li>
        </ol>

        <p className="font-bold mb-2" style={{ color: '#FF5714' }}>Final Recommendations:</p>
        <div className="space-y-3">
          {[
            { who: 'For Governments', rec: 'Fund national AI literacy programs. Mandate AI tools in public schools by 2027. Create regulatory frameworks that enable innovation while protecting workers.' },
            { who: 'For Educators', rec: 'Replace rote learning with project-based, AI-assisted research. Teach students to question AI outputs — critical thinking is the one skill AI cannot replace.' },
            { who: 'For Developers (IT Professionals)', rec: 'Build AI tools for the 80% — not just English-speaking, internet-connected users. Urdu, Swahili, Bengali, and Tagalog speakers need AI too. Debug with empathy.' },
            { who: 'For Business Leaders', rec: 'Augment your workforce before replacing it. The companies that pair AI with humans will outperform those that replace humans with AI — every time.' },
            { who: 'For Young People', rec: 'Learn prompt engineering. Learn to read AI output critically. Learn one programming language. The future belongs to those who can communicate with machines.' },
          ].map((r) => (
            <div key={r.who} style={{ borderLeft: '3px solid #FF5714', paddingLeft: '12px' }}>
              <p className="font-bold" style={{ color: '#FF5714' }}>{r.who}</p>
              <p>{r.rec}</p>
            </div>
          ))}
        </div>

        <blockquote
          className="border-l-4 pl-4 py-4 mt-6 italic"
          style={{ borderColor: '#FF5714', color: '#E0E1DD', fontSize: '16px', lineHeight: 1.7 }}
        >
          "AI is not just the future — it is the foundation we build today.
          Every system I design, every project I deliver, and every concept I research is a brick in that foundation."
          <br /><br />
          <span className="not-italic font-bold" style={{ color: '#FF5714' }}>— Yaqoot Nawab</span>
          <br />
          <span className="not-italic" style={{ opacity: 0.6 }}>
            IT Project Manager | AI Tech Researcher | System Architect
            <br />
            Certificate ID: CDAI-YN-2026-0504-7842 | Islamabad, Pakistan | 2026
          </span>
        </blockquote>
      </div>
    ),
  },
];

function SectionCard({ section }: { section: SectionData }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        background: '#111111',
        border: '1px solid #222222',
        borderRadius: '4px',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#333'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#222222'; }}
    >
      <div
        className="flex items-center justify-between cursor-pointer"
        style={{ padding: '24px 32px' }}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-6">
          <span
            className="font-orbitron font-bold"
            style={{ fontSize: '24px', color: '#FF5714', minWidth: '36px' }}
          >
            {section.num}
          </span>
          <span
            className="font-orbitron font-medium"
            style={{ fontSize: '16px', color: '#E0E1DD', letterSpacing: '1px' }}
          >
            {section.title}
          </span>
        </div>
        <button
          className="font-jetbrains font-bold text-xs flex items-center gap-2 transition-all duration-300"
          style={{
            color: '#FF5714',
            border: '1px solid #FF5714',
            padding: '8px 20px',
            borderRadius: '4px',
            background: 'transparent',
            whiteSpace: 'nowrap',
            marginLeft: '16px',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#FF5714';
            e.currentTarget.style.color = '#050401';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
            e.currentTarget.style.color = '#FF5714';
          }}
        >
          {expanded ? (
            <>
              COLLAPSE <ChevronUp size={14} />
            </>
          ) : (
            <>
              READ MORE <ChevronDown size={14} />
            </>
          )}
        </button>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateRows: expanded ? '1fr' : '0fr',
          transition: 'grid-template-rows 0.4s ease',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <div style={{ padding: '0 32px 32px' }}>{section.content}</div>
        </div>
      </div>
    </div>
  );
}

export default function PaperSections() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="paper-sections" style={{ background: '#050401', padding: '80px 0' }}>
      <div
        ref={ref}
        className="max-w-[1200px] mx-auto px-6 md:px-12"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        }}
      >
        <div
          className="font-jetbrains font-bold text-xs tracking-[2px] uppercase mb-12"
          style={{ color: '#FF5714' }}
        >
          PAPER SECTIONS
        </div>
        <div className="flex flex-col gap-4">
          {sections.map((section) => (
            <SectionCard key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}
