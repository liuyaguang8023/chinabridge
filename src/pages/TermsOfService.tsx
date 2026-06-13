import { useLanguage } from '@/i18n/LanguageContext'
import { ArrowLeft } from 'lucide-react'

export default function TermsOfService() {
  const { language } = useLanguage()

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-5 py-4 flex items-center justify-between">
          <a
            href="/"
            className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {language === 'en' ? 'Back to Home' : '返回首页'}
          </a>
          <a href="/" className="text-lg font-bold tracking-tight text-gray-900">
            China<span className="text-blue-500">Bridge</span>
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-5 py-16 lg:py-24">
        <div className="mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            {language === 'en' ? 'Terms of Service' : '服务条款'}
          </h1>
          <p className="text-gray-500">
            {language === 'en' ? 'Last updated: June 14, 2026' : '最后更新：2026年6月14日'}
          </p>
        </div>

        <div className="prose prose-lg max-w-none space-y-8">
          {language === 'en' ? (
            <>
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Service Description</h2>
                <p className="text-gray-600 leading-relaxed">
                  ChinaBridge provides paid consultation services to help international travelers plan their trips to China. 
                  Our services include visa guidance, accommodation and transportation advice, personalized itineraries, 
                  local food recommendations, and emergency support planning.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Payment and Pricing</h2>
                <p className="text-gray-600 leading-relaxed">
                  All prices are listed in USD on our website. Payment is required before consultation services begin. 
                  We accept payments via PayPal and Wise. Prices are subject to change with notice on our website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Cancellation and Refund Policy</h2>
                <p className="text-gray-600 leading-relaxed">
                  You may cancel your consultation request before the session begins for a full refund. Once the consultation 
                  session has started, no refunds are available. For package deals, unused sessions may be eligible for 
                  partial refund at our discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Consultation Delivery</h2>
                <p className="text-gray-600 leading-relaxed">
                  Consultations are delivered via email, video call, or other agreed-upon methods. Response times may vary 
                  based on your selected service package. We strive to provide accurate and up-to-date information, but 
                  cannot guarantee that all information will be error-free or applicable to your specific situation.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Limitation of Liability</h2>
                <p className="text-gray-600 leading-relaxed">
                  ChinaBridge provides advisory services only. We are not responsible for any losses, damages, or issues 
                  arising from your travel to China, including but not limited to visa denials, travel delays, accommodation 
                  issues, or health and safety incidents. Our liability is limited to the amount paid for the consultation services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Contact Information</h2>
                <p className="text-gray-600 leading-relaxed">
                  For questions about these Terms of Service, please contact us at{' '}
                  <a href="mailto:ygliu8023@gmail.com" className="text-blue-500 hover:text-blue-600">
                    ygliu8023@gmail.com
                  </a>{' '}
                  or via X (Twitter){' '}
                  <a 
                    href="https://x.com/liuyaguang0324" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-600"
                  >
                    @liuyaguang0324
                  </a>.
                </p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. 服务描述</h2>
                <p className="text-gray-600 leading-relaxed">
                  ChinaBridge 提供付费咨询服务，帮助国际旅行者规划中国之行。我们的服务包括签证指导、住宿和交通建议、
                  个性化行程、当地美食推荐和应急支持规划。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. 支付和定价</h2>
                <p className="text-gray-600 leading-relaxed">
                  我们网站上所有价格均以美元列出。咨询服务开始前需要支付费用。我们接受 PayPal 和 Wise 付款。
                  价格如有变更，将在我们的网站上通知。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. 取消和退款政策</h2>
                <p className="text-gray-600 leading-relaxed">
                  您可以在会话开始前取消咨询请求，获得全额退款。一旦咨询会话开始，不予退款。
                  对于套餐服务，未使用的会话可能根据我们的情况获得部分退款。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. 咨询交付</h2>
                <p className="text-gray-600 leading-relaxed">
                  咨询通过电子邮件、视频通话或其他约定方式进行。响应时间可能根据您选择的服务套餐而有所不同。
                  我们努力提供准确且最新的信息，但不能保证所有信息都是无错误的或适用于您的具体情况。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. 责任限制</h2>
                <p className="text-gray-600 leading-relaxed">
                  ChinaBridge 仅提供咨询服务。我们对您前往中国旅行所产生的任何损失、损害或问题不承担责任，
                  包括但不限于签证被拒、旅行延误、住宿问题或健康和安全事件。我们的责任仅限于咨询服务的付款金额。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. 联系信息</h2>
                <p className="text-gray-600 leading-relaxed">
                  如果您对本服务条款有任何疑问，请通过{' '}
                  <a href="mailto:ygliu8023@gmail.com" className="text-blue-500 hover:text-blue-600">
                    ygliu8023@gmail.com
                  </a>{' '}
                  或通过 X (Twitter){' '}
                  <a 
                    href="https://x.com/liuyaguang0324" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:text-blue-600"
                  >
                    @liuyaguang0324
                  </a>{' '}
                  联系我们。
                </p>
              </section>
            </>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-4xl mx-auto px-5 py-8 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} ChinaBridge. All rights reserved.
        </div>
      </div>
    </div>
  )
}
