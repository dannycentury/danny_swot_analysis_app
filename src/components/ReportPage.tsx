import { Download, Printer, RotateCcw, AlertCircle, Zap } from 'lucide-react'
import { SWOTData } from '../types/swot'
import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

interface ReportPageProps {
  data: SWOTData
  report: string
  onNewAnalysis: () => void
}

function downloadPDF(content: string, filename: string) {
  // Create a simple HTML document for PDF conversion
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${filename}</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1.6;
          color: #333;
          background: white;
          padding: 40px;
        }
        h1, h2, h3, h4, h5, h6 {
          color: #1f2937;
          margin-top: 24px;
          margin-bottom: 12px;
        }
        h1 { font-size: 28px; border-bottom: 3px solid #3b82f6; padding-bottom: 8px; }
        h2 { font-size: 22px; color: #1e40af; }
        h3 { font-size: 18px; }
        ul, ol {
          margin: 12px 0;
          padding-left: 24px;
        }
        li {
          margin: 8px 0;
        }
        strong {
          color: #1e40af;
          font-weight: 600;
        }
        .objective {
          background: #f3f4f6;
          border-left: 4px solid #3b82f6;
          padding: 16px;
          margin: 24px 0;
          border-radius: 4px;
        }
        .swot-summary {
          display: flex;
          gap: 20px;
          margin: 24px 0;
          flex-wrap: wrap;
        }
        .swot-box {
          flex: 1;
          min-width: 200px;
          padding: 16px;
          border-radius: 4px;
          border-left: 4px solid;
        }
        .swot-strength { border-left-color: #10b981; background: #ecfdf5; }
        .swot-weakness { border-left-color: #f59e0b; background: #fffbeb; }
        .swot-opportunity { border-left-color: #3b82f6; background: #eff6ff; }
        .swot-threat { border-left-color: #ef4444; background: #fef2f2; }
        .swot-title {
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 14px;
        }
        .swot-count {
          font-size: 20px;
          font-weight: bold;
          margin: 4px 0;
        }
        code {
          background: #f3f4f6;
          padding: 2px 6px;
          border-radius: 3px;
          font-family: 'Monaco', 'Courier', monospace;
        }
        blockquote {
          border-left: 4px solid #3b82f6;
          padding-left: 16px;
          margin-left: 0;
          color: #666;
          font-style: italic;
        }
      </style>
    </head>
    <body>
      <h1>SWOT Analysis Report</h1>
      <div class="objective">
        <strong>Objective:</strong> ${content.split('SWOT Summary')[0]}
      </div>
      ${content}
      <hr style="margin-top: 40px; border: none; border-top: 1px solid #e5e7eb;">
      <p style="text-align: center; color: #999; font-size: 12px; margin-top: 20px;">
        Generated with AI Strategic Consultation | SWOT Analysis Platform
      </p>
    </body>
    </html>
  `

  // Use html2pdf library
  const script = document.createElement('script')
  script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'
  script.onload = () => {
    const element = document.createElement('div')
    element.innerHTML = htmlContent
    const opt = {
      margin: 10,
      filename: filename,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' },
    }
    ;(window as any).html2pdf().set(opt).from(element).save()
  }
  document.head.appendChild(script)
}

export default function ReportPage({ data, report, onNewAnalysis }: ReportPageProps) {
  const [isCopied, setIsCopied] = useState(false)

  const handleDownloadPDF = () => {
    downloadPDF(report, `SWOT-Report-${new Date().getTime()}`)
  }

  const handlePrint = () => {
    window.print()
  }

  const handleCopyReport = () => {
    navigator.clipboard.writeText(report)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const swotStats = {
    strengths: data.strengths.filter(s => s.trim()).length,
    weaknesses: data.weaknesses.filter(w => w.trim()).length,
    opportunities: data.opportunities.filter(o => o.trim()).length,
    threats: data.threats.filter(t => t.trim()).length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Actions */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6 gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Zap className="text-blue-600" size={28} />
                <h1 className="text-4xl font-bold text-gray-900">AI-Generated Report</h1>
              </div>
              <p className="text-gray-600">Strategic insights powered by AI consultation</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 mb-6">
            <button
              onClick={handleDownloadPDF}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg transition-colors"
            >
              <Download size={20} />
              Download PDF
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-gray-600 hover:bg-gray-700 text-white font-bold px-6 py-2 rounded-lg transition-colors"
            >
              <Printer size={20} />
              Print
            </button>
            <button
              onClick={handleCopyReport}
              className={`flex items-center gap-2 font-bold px-6 py-2 rounded-lg transition-colors ${
                isCopied
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
              }`}
            >
              {isCopied ? '✓ Copied!' : 'Copy Report'}
            </button>
          </div>

          {/* Objective Display */}
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-l-4 border-blue-600 rounded p-6">
            <p className="text-sm font-semibold text-blue-900 mb-2">Your Objective</p>
            <p className="text-lg text-gray-900 leading-relaxed">{data.objective}</p>
          </div>
        </div>

        {/* SWOT Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-t-4 border-green-500">
            <h3 className="text-green-700 font-bold text-sm mb-2">STRENGTHS</h3>
            <p className="text-3xl font-bold text-green-600 mb-2">{swotStats.strengths}</p>
            <p className="text-xs text-gray-600">factors identified</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-t-4 border-amber-500">
            <h3 className="text-amber-700 font-bold text-sm mb-2">WEAKNESSES</h3>
            <p className="text-3xl font-bold text-amber-600 mb-2">{swotStats.weaknesses}</p>
            <p className="text-xs text-gray-600">factors identified</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-t-4 border-blue-500">
            <h3 className="text-blue-700 font-bold text-sm mb-2">OPPORTUNITIES</h3>
            <p className="text-3xl font-bold text-blue-600 mb-2">{swotStats.opportunities}</p>
            <p className="text-xs text-gray-600">factors identified</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 border-t-4 border-red-500">
            <h3 className="text-red-700 font-bold text-sm mb-2">THREATS</h3>
            <p className="text-3xl font-bold text-red-600 mb-2">{swotStats.threats}</p>
            <p className="text-xs text-gray-600">factors identified</p>
          </div>
        </div>

        {/* Report Content */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 prose prose-sm max-w-none">
          <div className="report-content space-y-4">
            <ReactMarkdown
              components={{
                h1: ({ node, ...props }) => (
                  <h1 className="text-3xl font-bold text-gray-900 mt-8 mb-4 pb-2 border-b-2 border-blue-600" {...props} />
                ),
                h2: ({ node, ...props }) => (
                  <h2 className="text-2xl font-bold text-blue-900 mt-6 mb-3" {...props} />
                ),
                h3: ({ node, ...props }) => (
                  <h3 className="text-xl font-bold text-gray-800 mt-4 mb-2" {...props} />
                ),
                p: ({ node, ...props }) => (
                  <p className="text-gray-700 leading-relaxed mb-3" {...props} />
                ),
                ul: ({ node, ...props }) => (
                  <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700" {...props} />
                ),
                ol: ({ node, ...props }) => (
                  <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700" {...props} />
                ),
                li: ({ node, ...props }) => (
                  <li className="ml-2" {...props} />
                ),
                strong: ({ node, ...props }) => (
                  <strong className="font-bold text-blue-900" {...props} />
                ),
                code: ({ node, ...props }) => (
                  <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800" {...props} />
                ),
                blockquote: ({ node, ...props }) => (
                  <blockquote className="border-l-4 border-blue-500 pl-4 py-2 italic text-gray-600 my-4" {...props} />
                ),
              }}
            >
              {report}
            </ReactMarkdown>
          </div>
        </div>

        {/* Navigation Footer */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onNewAnalysis}
            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-lg transition-colors"
          >
            <RotateCcw size={20} />
            Create New Analysis
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-8 py-3 rounded-lg transition-colors"
          >
            Back to Home
          </button>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12 text-gray-600 text-sm">
          <p>
            This report was generated using AI-powered strategic consultation.
            <br />
            Use these insights as a starting point for your strategic planning process.
          </p>
        </div>
      </div>
    </div>
  )
}
