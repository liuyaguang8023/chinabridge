import { useLanguage } from '@/i18n/LanguageContext'
import { ArrowLeft } from 'lucide-react'

export default function PrivacyPolicy() {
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
            {language === 'en' ? 'Privacy Policy' : '隐私政策'}
          </h1>
          <p className="text-gray-500">
            {language === 'en' ? 'Last updated: June 14, 2026' : '最后更新：2026年6月14日'}
          </p>
        </div>

        <div className="prose prose-lg max-w-none space-y-8">
          {language === 'en' ? (
            <>
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Information We Collect</h2>
                <p className="text-gray-600 leading-relaxed">
                  When you contact us through email or X (Twitter), we may collect your name, email address, 
                  and any information you choose to share regarding your travel plans to China. We do not use 
                  cookies or tracking technologies on this website.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. How We Use Your Information</h2>
                <p className="text-gray-600 leading-relaxed">
                  We use the information you provide solely to respond to your inquiries and provide consultation 
                  services related to traveling in China. We do not sell, rent, or share your personal information 
                  with third parties.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Data Storage and Security</h2>
                <p className="text-gray-600 leading-relaxed">
                  Your communications with us (emails, messages) are stored securely using standard email and 
                  messaging platform security. We retain your information only as long as necessary to provide 
                  our services or as required by law.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Your Rights</h2>
                <p className="text-gray-600 leading-relaxed">
                  You have the right to request access to, correction of, or deletion of your personal information. 
                  To exercise these rights, please contact us at ygliu8023@gmail.com.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Contact Us</h2>
                <p className="text-gray-600 leading-relaxed">
                  If you have any questions about this Privacy Policy, please contact us at{' '}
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
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. 信息收集</h2>
                <p className="text-gray-600 leading-relaxed">
                  当您通过电子邮件或 X (Twitter) 联系我们时，我们可能会收集您的姓名、电子邮件地址以及您选择分享的
                  任何有关中国旅行计划的信息。我们不在本网站上使用 Cookie 或跟踪技术。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. 信息使用</h2>
                <p className="text-gray-600 leading-relaxed">
                  我们仅使用您提供的信息来回复您的咨询并提供与中国旅行相关的咨询服务。我们不会出售、出租或
                  与第三方共享您的个人信息。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. 数据存储和安全</h2>
                <p className="text-gray-600 leading-relaxed">
                  您与我们的通信（电子邮件、消息）使用标准电子邮件和消息平台安全措施进行安全存储。
                  我们仅在提供必要的服务或法律要求的时间内保留您的信息。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. 您的权利</h2>
                <p className="text-gray-600 leading-relaxed">
                  您有权要求访问、更正或删除您的个人信息。要行使这些权利，请通过 ygliu8023@gmail.com 联系我们。
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. 联系我们</h2>
                <p className="text-gray-600 leading-relaxed">
                  如果您对本隐私政策有任何疑问，请通过{' '}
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
