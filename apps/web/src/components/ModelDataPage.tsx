import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, Cpu, Database, Layers, ShieldCheck, Zap } from 'lucide-react';

const METRICS = [
  { label: 'Test internal ketat (1.259)', value: '98,73%', note: 'Macro-F1 0,9669 · 16 error (0 flip-leak)' },
  { label: 'Eksternal kanonik (344)', value: '97,38%', note: 'Macro-F1 0,9733 · 9 error (apel & pisang)' },
  { label: 'Jeruk eksternal (540)', value: '100,0%', note: 'Holdout 5 folder (hijau, segar, busuk, cacat)' },
  { label: 'Foto liar Wikimedia (16)', value: '81,25%', note: '13/16 benar (naik dari 11/16 pada v2)' },
];

const CLASSES = [
  { name: 'fresh_apple', label: 'Apel segar', support: 368 },
  { name: 'rotten_apple', label: 'Apel busuk', support: 25 },
  { name: 'fresh_banana', label: 'Pisang segar', support: 339 },
  { name: 'rotten_banana', label: 'Pisang busuk', support: 193 },
  { name: 'fresh_orange', label: 'Jeruk segar', support: 289 },
  { name: 'rotten_orange', label: 'Jeruk busuk', support: 45 },
];

const EVALUATION = [
  ['Test internal ketat (1.259 citra, 0 flip-leak)', '98,73%'],
  ['Test eksternal kanonik (344 citra, 3 kelas hadir)', '97,38%'],
  ['Green orange holdout (180 citra)', '100,0%'],
  ['Fresh orange eksternal holdout (90 citra)', '100,0%'],
  ['Rotten orange eksternal holdout (90 citra)', '100,0%'],
  ['Blackspot orange holdout (90 citra)', '100,0%'],
  ['Canker orange holdout (90 citra)', '100,0%'],
  ['Wikimedia foto liar (16 citra, sanity check)', '81,25% (13/16)'],
];

const PIPELINE = [
  { title: 'Input 224×224×3', desc: 'RGB [0, 1], koreksi EXIF & resize bilinear' },
  { title: 'Rescaling(2, −1)', desc: 'Normalisasi internal ke rentang [-1, 1]' },
  { title: 'MobileNetV3Small', desc: 'Ekstraksi fitur 7×7×576 (ImageNet + fine-tune)' },
  { title: 'Global Average Pool', desc: 'Vektor fitur 576 dimensi (+ OOD MobileCLIP2)' },
  { title: 'Dense 6 + Softmax', desc: 'Probabilitas 6 kelas kesegaran buah' },
];

export const ModelDataPage: React.FC = () => {
  return (
    <section className="pt-28 pb-20 bg-[#0A2E19] text-white min-h-screen border-t-2 border-black">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#8DF947] mb-2">
            <BarChart3 size={14} />
            Riset & Evaluasi
          </span>
          <h1 className="font-passata text-5xl sm:text-7xl text-shadow-3d-white uppercase leading-none">
            MODEL &amp; DATA
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
            Seluruh angka di halaman ini diambil langsung dari artefak evaluasi model aktif{' '}
            <code className="font-mono-tech text-xs bg-white/15 px-1.5 py-0.5 rounded">
              mobilenetv3small_revisi_green
            </code>
            , dilatih pada split anti-leakage ketat (0 flip-leak) dan dievaluasi jujur termasuk foto luar domain.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-[#F7F2E5] text-black rounded-2xl border-3 border-black shadow-[5px_5px_0_#000000] p-5 interactive-card"
            >
              <div className="font-mono-tech text-[10px] uppercase tracking-widest text-black/60">
                {metric.label}
              </div>
              <div className="font-passata text-4xl text-[#1E6B3E] font-bold mt-2">
                {metric.value}
              </div>
              <p className="text-[11px] font-semibold text-black/60 mt-2 leading-snug">
                {metric.note}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6 mt-6">
          <div className="lg:col-span-7 bg-[#F7F2E5] text-black rounded-3xl border-3 border-black shadow-[6px_6px_0_#000000] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Cpu size={18} className="text-[#1E6B3E]" />
              <h2 className="font-passata text-2xl uppercase font-bold">Arsitektur Model</h2>
            </div>

            <div className="space-y-2">
              {PIPELINE.map((step, index) => (
                <div
                  key={step.title}
                  className="flex items-center gap-3 rounded-xl border border-black/15 bg-white p-3"
                >
                  <span className="w-7 h-7 shrink-0 rounded-full bg-[#1E6B3E] text-white font-mono-tech text-[11px] font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <div className="font-bold text-sm">{step.title}</div>
                    <div className="font-mono-tech text-[10px] text-black/60">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="rounded-xl border border-black/15 bg-white p-2">
                <div className="font-passata text-xl font-bold text-[#1E6B3E]">942.582</div>
                <div className="text-[10px] font-semibold text-black/60">parameter</div>
              </div>
              <div className="rounded-xl border border-black/15 bg-white p-2">
                <div className="font-passata text-xl font-bold text-[#1E6B3E]">4,13 MB</div>
                <div className="text-[10px] font-semibold text-black/60">ukuran .keras</div>
              </div>
              <div className="rounded-xl border border-black/15 bg-white p-2">
                <div className="font-passata text-xl font-bold text-[#1E6B3E]">7×7×576</div>
                <div className="text-[10px] font-semibold text-black/60">feature Grad-CAM</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F7F2E5] text-black rounded-3xl border-3 border-black shadow-[6px_6px_0_#000000] p-6">
            <div className="flex items-center gap-2 mb-4">
              <Layers size={18} className="text-[#1E6B3E]" />
              <h2 className="font-passata text-2xl uppercase font-bold">Enam Kelas</h2>
            </div>
            <div className="space-y-1.5">
              {CLASSES.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-3 rounded-xl border border-black/15 bg-white px-3 py-2"
                >
                  <div>
                    <div className="font-mono-tech text-[11px] font-bold">{item.name}</div>
                    <div className="text-[10px] text-black/60 font-semibold">{item.label}</div>
                  </div>
                  <span className="font-mono-tech text-[10px] text-black/60">
                    n={item.support}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-black/55 font-semibold mt-3">
              Support di kanan berasal dari test internal ketat (1.259 citra). Kelas Apel Busuk memiliki support terkecil (n=25).
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mt-6">
          <div className="bg-[#F7F2E5] text-black rounded-3xl border-3 border-black shadow-[6px_6px_0_#000000] p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck size={18} className="text-[#1E6B3E]" />
              <h2 className="font-passata text-2xl uppercase font-bold">Hasil Evaluasi</h2>
            </div>
            <div className="space-y-1.5">
              {EVALUATION.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 border-b border-black/10 pb-1.5 text-xs"
                >
                  <span className="font-medium text-black/75">{label}</span>
                  <span className="font-mono-tech font-bold text-[#1E6B3E]">{value}</span>
                </div>
              ))}
            </div>
            <p className="text-[10px] text-black/55 font-semibold mt-3">
              Catatan audit: Split internal revisi memisahkan klaster crop dHash &le; 2 dan flip_dHash &le; 2 (0 bocor mirror-flip).
              Audit embedding mencatat 173/1.259 frame sangat mirip (cos_sim &gt; 0,98), dengan akurasi subset bebas-bocor ketat 98,62%.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-[#F7F2E5] text-black rounded-3xl border-3 border-black shadow-[6px_6px_0_#000000] p-6">
              <div className="flex items-center gap-2 mb-3">
                <Database size={18} className="text-[#1E6B3E]" />
                <h2 className="font-passata text-2xl uppercase font-bold">Dataset</h2>
              </div>
              <ul className="space-y-1.5 text-xs font-medium text-black/75 list-disc pl-4">
                <li>Dataset internal Pascal VOC: 3.093 citra unik, 6.977 crop buah.</li>
                <li>AFQC apple: 2.320 citra apel segar dan busuk.</li>
                <li>Banana overripe: 1.195 citra pisang terlalu matang.</li>
                <li>Mendeley / Orange external: jeruk hijau, segar, busuk, blackspot, dan canker.</li>
                <li>Foto liar Wikimedia: 16 citra uji silang non-dataset (13/16 benar).</li>
              </ul>
            </div>

            <div className="bg-[#F7F2E5] text-black rounded-3xl border-3 border-black shadow-[6px_6px_0_#000000] p-6">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={18} className="text-[#1E6B3E]" />
                <h2 className="font-passata text-2xl uppercase font-bold">Keterbatasan &amp; Explainability</h2>
              </div>
              <ul className="space-y-1.5 text-xs font-medium text-black/75 list-disc pl-4">
                <li>Model hanya memprediksi 6 kelas buah; analisis bercak/tekstur dihitung oleh OpenCV.</li>
                <li>Gerbang OOD ganda (MobileCLIP2 + jarak embedding) menolak objek non-buah.</li>
                <li>Status RAGU aktif jika keyakinan &lt; 60%, multi-buah, atau foto buram/gelap pada keyakinan rendah.</li>
                <li>TTA adaptif (flip + center-crop) aktif saat keyakinan awal di bawah 80%.</li>
                <li>Hanya menilai tampilan visual kulit luar, bukan jaminan keamanan pangan.</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#8DF947] text-black border-2 border-black shadow-[3px_3px_0_#000000] font-passata text-sm uppercase font-bold hover:bg-[#A3FF6B] transition-colors"
          >
            Coba Analisis
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/cara-kerja"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 text-white border-2 border-white/40 font-passata text-sm uppercase font-bold hover:bg-white/25 transition-colors"
          >
            Lihat Cara Kerja
          </Link>
        </div>
      </div>
    </section>
  );
};
