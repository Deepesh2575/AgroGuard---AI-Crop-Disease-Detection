import { ArrowRight, Leaf, ShieldAlert } from 'lucide-react'

export function ResultCard({ result, onReset }) {
    const isHealthy = result.disease.toLowerCase().includes('healthy');
    const confidence = (result.confidence * 100).toFixed(1);

    return (
        <div className="bg-white">
            <div className={`rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 mb-8 ${isHealthy ? 'bg-green-50 border border-green-100' : 'bg-red-50 border border-red-100'}`}>

                <div className={`w-20 h-20 rounded-full flex items-center justify-center shrink-0 ${isHealthy ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                    {isHealthy ? <Leaf className="w-10 h-10" /> : <ShieldAlert className="w-10 h-10" />}
                </div>

                <div className="text-center md:text-left">
                    <h2 className="text-2xl font-bold text-gray-900 uppercase mb-1">{result.disease}</h2>
                    <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isHealthy ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'}`}>
                        Confidence: {confidence}%
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Diagnosis & Remedy</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {result.remedy}
                    </p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 flex flex-col justify-center items-center text-center">
                    <h5 className="font-bold text-gray-800 mb-4">Was this helpful?</h5>
                    <button
                        onClick={onReset}
                        className="bg-fasal-primary hover:bg-fasal-dark text-white px-6 py-3 rounded-xl font-bold w-full transition-colors flex items-center justify-center gap-2"
                    >
                        New Scan <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}
