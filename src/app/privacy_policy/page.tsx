'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

const PrivacyPolicy: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('');

  const sections = [
    { id: 'introduction', title: '1. Introduction' },
    { id: 'basic-information', title: '2. Basic Information' },
    { id: 'information-we-collect', title: '3. Information We Collect' },
    { id: 'legal-basis', title: '4. Legal Basis for Processing' },
    { id: 'how-we-use', title: '5. How We Use Information' },
    { id: 'data-sharing', title: '6. Data Sharing and Disclosure' },
    { id: 'data-retention', title: '7. Data Retention' },
    { id: 'data-security', title: '8. Data Security' },
    { id: 'user-rights', title: '9. User Rights and Choices' },
    { id: 'international-transfers', title: '10. International Data Transfers' },
    { id: 'policy-updates', title: '11. Updates to This Policy' },
    { id: 'contact', title: '12. Contact Information' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Check if we're at the bottom of the page
      if (windowHeight + window.scrollY >= documentHeight - 50) {
        setActiveSection('contact');
        return;
      }

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Image 
              src="/Logo.svg" 
              alt="BeehubHR Logo" 
              width={150} 
              height={40}
              priority
            />
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            {/* Table of Contents - Left Sidebar */}
            <aside className="hidden lg:block w-64 shrink-0">
              <nav className="sticky top-24 bg-white rounded-lg shadow-sm border border-gray-200 px-2.5 py-4">
                <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-wide">
                  Table of Contents
                </h2>
                <ul className="space-y-2">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`text-left w-full text-sm py-2 px-3 rounded-md transition-all duration-200 ${
                          activeSection === section.id
                            ? 'bg-orange-50 text-orange-400 font-medium'
                            : 'text-gray-600 hover:bg-[#F07000] hover:text-white'
                        }`}
                      >
                        {section.title}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
              
              <div className="fixed bottom-52 left-4 lg:left-auto  w-64 bg-[#FDF2ED] rounded-lg p-4  border border-[#C9C5C4] mt-7">
                <p className="text-sm text-gray-700 w-57 px-2">
                  <span className="font-semibold">Last Updated</span><br />
                  November 2025
                </p>
              </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-8 lg:p-12">
              {/* Introduction */}
              <section id="introduction" className="mb-12">
                <h1 className="text-3xl font-semibold text-gray-900 my-4">Privacy Policy</h1>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR is a Human Resource Management System (HRMS) designed to help organisations manage
                  employee information, attendance, payroll-related processes, and related HR functions. Protecting the
                  privacy of individuals is important to us. This policy explains the types of information we collect, how
                  we use it, who we share it with, the legal bases on which we process it, and the choices and rights
                  available to users under applicable laws such as the GDPR, CCPA/CPRA, and India's Digital Personal
                  Data Protection Act, 2023 (DPDP Act).
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This Privacy Policy applies to the BeehubHR web application, mobile applications, and related services
                  offered to organisations and their employees.
                </p>
              </section>

              {/* Basic Information */}
              <section id="basic-information" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Basic Information</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">2.1 Legal Entity</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR (hereinafter referred to as "the Application", "the Website", or "the Platform") is owned
                  and operated by Remitbee Incorporated, a company duly registered and existing under the laws of
                  Canada. For the purposes of the India DPDP Act, Remitbee Incorporated acts as a Data Fiduciary to
                  the extent that it determines the purposes and means of processing personal data through the Platform.
                  Each client organisation using BeehubHR also acts as a Data Fiduciary for its own employees' data.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">2.2 Registered Office</h3>
                <p className="text-gray-700 leading-relaxed mb-2">
                  The registered office of Remitbee Incorporated is located at:
                </p>
                <address className="text-gray-700 leading-relaxed not-italic bg-gray-50 p-4 rounded-md border-l-4" style={{ borderLeftColor: '#F07000' }}>
                 No. 36/1, 3rd floor, Ceebros Knowledge Tower, Little Mount,<br />
                  Saidapet, Chennai, Tamil Nadu 600015<br />
                  India.
                </address>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">2.3 Data Protection Officer</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For users located in the European Economic Area (EEA), the United Kingdom, and other jurisdictions where a Data Protection Officer (DPO) is required or recommended, Remitbee Incorporated has
                  designated the following contact for data protection matters:
                </p>
                <div className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-md border-l-4" style={{ borderLeftColor: '#F07000' }}>
                  <p className="font-medium">People Operations – Team Lead</p>
                  <p>Data Protection Officer</p>
                  <p>Email: <a href="mailto:beehubhr@gmail.com" className="text-blue-600 hover:underline">beehubhr@gmail.com</a></p>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">2.4 Contact Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For any questions, concerns, or requests regarding this Privacy Policy or your personal data, please
                  contact us via email at:
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <a href="mailto:beehubhr@gmail.com" className="text-blue-600 hover:underline font-medium">beehubhr@gmail.com</a>
                </p>
                <p className="text-gray-700 leading-relaxed">
                  We will make every effort to respond to all privacy-related inquiries within a reasonable time frame, and
                  in any case within the timelines required by applicable law.
                </p>
              </section>

              {/* Information We Collect */}
              <section id="information-we-collect" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.1 Overview</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To provide an efficient and personalized Human Resource Management experience, BeehubHR collects
                  and processes certain types of information from users. The categories of information we collect depend
                  on how you use the Platform, whether as an organisation administrator, employee, or HR manager.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.2 Personal Information Provided by Users</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When you or your organisation use the Platform, we may collect the following categories of personal
                  information:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>
                    <strong>Identity and Contact Information:</strong> Name, email address, phone number, physical address,
                    and other basic identity details.
                  </li>
                  <li>
                    <strong>Employment and Organisational Information:</strong> Job title, employee identification number,
                    reporting manager details, employment status, department, and associated organisation.
                  </li>
                  <li>
                    <strong>Attendance and Work-Related Data:</strong> Work attendance records, leave details, shift information, and payroll-related data. This includes automatically tracked work hours based on system
                    clock-in/clock-out activity and automatic clock-out when pre-defined maximum working hours are
                    exceeded.
                  </li>
                  <li>
                    <strong>Compensation and Financial Information:</strong> Salary details, allowances, deductions, and other
                    payroll information necessary for organisational HR and payroll management.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Currently, BeehubHR allows organisations to store certain documents or files related to HR and employee
                  management. These files are securely stored with reputable cloud storage providers under strict access
                  control and encryption policies.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.3 Sensitive Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In certain circumstances, we may process sensitive personal information necessary for HR and compliance
                  purposes, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Government-issued identification details such as PAN or Aadhaar numbers, where required by law
                    or for payroll and statutory compliance.</li>
                  <li>Salary information as part of payroll management.</li>
                  <li>Basic health-related information such as age and blood group, solely for internal HR recordkeeping
                    or emergency purposes.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR ensures that such data is handled with appropriate security safeguards and in compliance
                  with applicable data protection laws. Where required by law, additional protections and safeguards are
                  applied to sensitive data.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.4 Automatically Collected Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When you access the Platform through the website or mobile applications, certain information is automatically collected to ensure service performance, analytics, and compatibility. This includes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Platform usage data such as the device type (web, Android, iOS), operating system, and version.</li>
                  <li>Technical information including browser type, application logs, error logs, and timestamps of activity.</li>
                  <li>Login and logout times, as well as automatic clock-out events for attendance and time-tracking
                    purposes.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We do not collect continuous activity monitoring or GPS location data. This information helps us
                  optimize user experience, improve performance, and maintain security.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.5 Cookies and Local Storage</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR uses local storage mechanisms and session management tools to ensure secure, seamless, and
                  persistent access to the Platform. These include:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Session Storage</li>
                  <li>Redux State Storage</li>
                  <li>Local Async Storage</li>
                  <li>Shared Preferences</li>
                  <li>Local Storage for web, Android, and iOS applications</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  These technologies help in storing user preferences, maintaining active sessions, and enabling certain
                  offline or state-preserving functionality. We do not use third-party advertising cookies or cross-site
                  tracking technologies at this time.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">3.6 Data Accuracy</h3>
                <p className="text-gray-700 leading-relaxed">
                  Organisations using BeehubHR are responsible for ensuring that the data entered into the Platform is
                  accurate and up to date. Users are encouraged to verify their information regularly and report any
                  inaccuracies to their HR department or system administrator.
                </p>
              </section>

              {/* Legal Basis for Processing */}
              <section id="legal-basis" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Legal Basis for Processing (GDPR and Similar Laws)</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Where the General Data Protection Regulation (GDPR), the UK GDPR, or similar laws apply, BeehubHR relies on specific legal bases for processing personal data:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-gray-700 mb-4">
                  <li>
                    <strong>Contractual Necessity:</strong> Processing is necessary to perform a contract or to take steps at the
                    request of the data subject prior to entering into a contract. This includes the creation and maintenance of user accounts, employee records, attendance tracking, and access to HR functionality.
                  </li>
                  <li>
                    <strong>Legal Obligation:</strong> Processing is necessary to comply with legal obligations, such as maintaining
                    payroll records, tax-related records, and statutory reporting obligations, including the use of PAN
                    and similar identifiers where required.
                  </li>
                  <li>
                    <strong>Contractual Necessity and Legal Obligation (Combined):</strong> Payroll and compensation data
                    are processed both to fulfil employment-related arrangements and to comply with statutory obligations.
                  </li>
                  <li>
                    <strong>Legitimate Interests:</strong> In limited cases, we may process data to support our legitimate interests
                    or those of an organisation using BeehubHR, such as improving the Platform, maintaining security,
                    preventing misuse, and performing internal analytics, provided these interests are not outweighed
                    by the rights and freedoms of individuals.
                  </li>
                  <li>
                    <strong>Vital Interests:</strong> Basic health-related information such as blood group may be processed when
                    necessary to protect the vital interests of an individual in emergency situations.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  BeehubHR does not rely on consent as the primary legal basis for HR-related data processing, as employees may not be in a position to freely give or withhold consent without consequences.
                </p>
              </section>

              {/* How We Use Information */}
              <section id="how-we-use" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. How We Use Information</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.1 Purpose of Processing</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR collects and processes personal information strictly for legitimate business purposes related
                  to human resource and payroll management within an organisation. The information is used solely to
                  facilitate HR operations and ensure smooth functioning of the Platform. We do not sell, rent, or share
                  personal data with third parties for marketing or unrelated commercial purposes.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.2 Primary Uses of Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The personal data collected through the Platform may be used for the following purposes:
                </p>
                <ul className="list-disc pl-6 space-y-3 text-gray-700 mb-4">
                  <li>
                    <strong>Employee Management:</strong> To maintain employee profiles, manage attendance, leaves, performance-related records, and HR workflows.
                  </li>
                  <li>
                    <strong>Payroll Processing:</strong> To calculate and process employee salaries, deductions, benefits, and statutory payments in accordance with company policies and legal requirements.
                  </li>
                  <li>
                    <strong>Communication and Notifications:</strong> To send system-generated notifications or alerts regarding
                    leave approvals, attendance regularisations, policy updates, or other HR-related actions.
                  </li>
                  <li>
                    <strong>Access Control and Authentication:</strong> To verify user identity, maintain secure login sessions,
                    and manage user roles and permissions within the Platform.
                  </li>
                  <li>
                    <strong>System Maintenance and Support:</strong> To monitor, maintain, and improve the functionality,
                    reliability, and security of the Platform for authorized users.
                  </li>
                  <li>
                    <strong>Security and Misuse Prevention:</strong> To detect and prevent unauthorized access, abuse, or misuse
                    of the Platform and to protect the rights, property, and safety of users and the organisation.
                  </li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.3 Internal Use Only</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All personal data processed by BeehubHR remains accessible only to authorized personnel within the
                  respective organisation and to system administrators of Remitbee Incorporated as required for technical
                  maintenance, support, and troubleshooting. Data is never sold to external third parties.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.4 Legal Compliance and Safety</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Where necessary, BeehubHR may use or disclose personal information to comply with legal obligations,
                  respond to lawful requests from public authorities, resolve disputes, or enforce applicable terms of service.
                  Such disclosures will only occur in compliance with applicable laws and with adequate safeguards in place
                  to protect user privacy.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">5.5 Automated Processes and Decision-Making</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR uses certain automated processes to improve operational efficiency, such as automatically
                  marking attendance status based on clock-in activity, scheduled shifts, or automatic clock-out when
                  configured maximum working hours are exceeded. This includes automatically tracking work hours
                  based on the time of system log-in and log-out.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  These automated actions are administrative in nature and are used to support HR and payroll operations.
                  BeehubHR does not use automated decision-making systems to make employment decisions with legal
                  or similarly significant effects on users (such as automated hiring, termination, or promotion decisions).
                  Any HR decisions based on attendance or performance data remain subject to organisational policies
                  and human review.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  If BeehubHR introduces automated decision-making tools in the future that have such effects, affected
                  users will be provided with appropriate information and rights, including the right to obtain human
                  review where required by law.
                </p>
              </section>

              {/* Data Sharing and Disclosure */}
              <section id="data-sharing" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Data Sharing and Disclosure</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">6.1 Overview</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR respects the privacy of all users and organisations using the Platform. We do not sell, rent,
                  or trade personal information to any third parties. All data collected through the Platform is used
                  strictly for internal HR and payroll management purposes within the respective organisation and for the
                  operation and improvement of the Platform.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">6.2 Trusted Third-Party Service Providers</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To operate the Platform effectively and ensure reliable performance, BeehubHR relies on certain trusted
                  third-party service providers. These providers assist in delivering specific functionalities essential to the
                  Platform's operation and maintenance, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>
                    <strong>Email Communication Services:</strong> For sending system-generated communications such as account notifications, leave approvals, and password resets.
                  </li>
                  <li>
                    <strong>File and Document Storage Services:</strong> For securely storing documents and attachments uploaded by users or organisations with enterprise-grade encryption and redundancy.
                  </li>
                  <li>
                    <strong>Hosting and Cloud Infrastructure Providers:</strong> For running the BeehubHR Platform on secure,
                    cloud-based infrastructure that supports data hosting, backup, and infrastructure monitoring.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All such third parties act solely as data processors on behalf of BeehubHR and are contractually bound
                  to maintain the confidentiality, integrity, and security of the data. They are not authorized to access or
                  use personal information for any purpose other than performing their designated service functions.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">6.3 Internal Access Control</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Access to personal data within BeehubHR is strictly limited to authorized personnel who require it to
                  perform operational or technical duties such as customer support, troubleshooting, and maintenance. All
                  such personnel are subject to confidentiality obligations and data protection standards consistent with
                  company policy.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">6.4 Legal Obligations</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR may disclose personal information only where required by applicable law, regulation, or legal
                  process, or in response to valid governmental or judicial requests. Such disclosures will always be carried
                  out in a manner that ensures the protection of user privacy and complies with relevant data protection
                  legislation.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">6.5 Aggregated and Non-Personal Information</h3>
                <p className="text-gray-700 leading-relaxed">
                  BeehubHR may use aggregated or anonymized data for internal research, analytics, and service enhancement. This information does not personally identify any individual user and falls outside the scope of
                  personal data under applicable laws.
                </p>
              </section>

              {/* Data Retention */}
              <section id="data-retention" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Data Retention</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">7.1 Retention Policy</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR retains personal and organisational data only for as long as it is necessary to fulfil the
                  purposes described in this Privacy Policy, including HR operations, payroll processing, security, and
                  legal compliance.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">7.2 Retention Duration and Anonymization</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In general, personal data is retained for:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>The duration of an individual's employment and active use of the Platform, and</li>
                  <li>An additional period as required or permitted by law for recordkeeping, audit, and compliance
                    purposes.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  After the applicable retention period, personal data may be:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Permanently deleted, or</li>
                  <li>Irreversibly anonymized so that it no longer identifies any individual.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR may retain non-identifiable, anonymized HR data indefinitely for analytics, reporting, trend
                  analysis, and service improvement, provided such data cannot be used to re-identify individuals.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">7.3 Administrative Control and Deletion Rights</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Organisations and authorized administrators using the BeehubHR Platform have full control over the
                  data they manage. They may at any time:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Permanently delete individual employee records ("hard delete") from their organisation's database
                    within the Platform.</li>
                  <li>Remove user accounts or entire organisational datasets as needed for compliance, restructuring, or
                    internal policy requirements.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Once data is hard deleted by an administrator, it is permanently erased from the active systems and
                  cannot be restored by BeehubHR. Certain anonymized or aggregated data may remain for statistical
                  purposes, but will no longer be linked to any identifiable individual.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">7.4 Backup and Archival Copies</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  System backups may temporarily retain deleted data for technical and recovery purposes. Such data
                  remains securely encrypted and is automatically overwritten or purged in accordance with BeehubHR's
                  data management and security protocols.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">7.5 Legal and Regulatory Compliance</h3>
                <p className="text-gray-700 leading-relaxed">
                  In certain cases, BeehubHR or the organisation may be required to retain specific records to comply with
                  applicable laws, audit requirements, or regulatory obligations. These exceptions will always align with
                  lawful retention requirements and data minimization principles.
                </p>
              </section>

              {/* Data Security */}
              <section id="data-security" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Data Security</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">8.1 Commitment to Security</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR takes the protection of personal and organisational data seriously. We implement robust
                  technical and organisational measures designed to maintain the confidentiality, integrity, and availability
                  of all information processed through the Platform.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">8.2 Data Encryption</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All data transmitted between users and the BeehubHR servers is protected using Secure Socket Layer
                  (SSL) and Transport Layer Security (TLS) protocols via HTTPS. This ensures that sensitive information
                  such as login credentials and employee data remains secure during transmission. Data stored within
                  the Platform is safeguarded using encryption and hashing mechanisms. Passwords and other sensitive
                  information are stored in encrypted form and are not accessible in plain text at any point.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">8.3 Access Control</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Access to data within BeehubHR is governed by a structured role-based access control (RBAC) system,
                  which restricts information access based on user roles and responsibilities. The following access levels
                  are defined within the Platform:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>
                    <strong>Super Admin:</strong> Full system-level access to manage all organisations, configurations, and administrative functions.
                  </li>
                  <li>
                    <strong>Admin:</strong> Organisational-level access for managing employees, payroll, attendance, and HR operations within a specific company.
                  </li>
                  <li>
                    <strong>Manager:</strong> Limited access to departmental or team-level data for reviewing attendance, approving
                    leave requests, and managing subordinate activities.
                  </li>
                  <li>
                    <strong>Employee:</strong> Restricted access to their own personal, attendance, and leave information.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Each role is designed to ensure that users only access data relevant to their scope of responsibility.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">8.4 Infrastructure and Monitoring</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR operates on a secure cloud infrastructure that incorporates continuous monitoring, intrusion
                  detection, and regular security assessments. All system access is logged, and activities are audited
                  periodically to ensure compliance with security best practices and to detect potential abuse or misuse.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">8.5 Incident Management</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  In the unlikely event of a data breach or unauthorized access, BeehubHR has a defined incident response process. Affected organisations will be notified promptly in accordance with applicable laws and
                  regulations, along with details of remedial actions taken to mitigate the impact.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">8.6 User Responsibility</h3>
                <p className="text-gray-700 leading-relaxed">
                  While BeehubHR implements strong safeguards, users and organisations are responsible for maintaining
                  the confidentiality of their login credentials and ensuring appropriate use of the Platform. Unauthorized
                  sharing of credentials or improper access management may compromise data security.
                </p>
              </section>

              {/* User Rights and Choices */}
              <section id="user-rights" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. User Rights and Choices</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.1 Overview</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR values transparency and accountability in the way personal data is managed. We are committed to ensuring that users and organisations retain control over their information and can exercise
                  their rights in accordance with applicable data protection laws.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.2 Access to Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Employees and users with authorized access can view their personal and employment-related information
                  through the BeehubHR Platform. This includes details such as contact information, attendance, leave
                  records, and payroll data, as provided by their organisation.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.3 Correction and Updates</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Employees do not have direct editing privileges for their personal data in most cases. If any information
                  is inaccurate, outdated, or incomplete, users must contact their organisation's administrator to request
                  the necessary corrections. The administrator can update the data through the administrative control
                  panel within the Platform.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.4 Data Deletion Requests</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Users who wish to delete their account or associated personal data may do so by submitting a request
                  to their respective organisation's administrator or by contacting BeehubHR support at:
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <a href="mailto:beehubhr@gmail.com" className="text-blue-600 hover:underline font-medium">beehubhr@gmail.com</a>
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Upon receiving a valid request, the organisation or BeehubHR team will process the deletion in accordance
                  with internal verification procedures and applicable legal obligations. Once deleted from active systems,
                  the data cannot be recovered.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.5 Organisational Rights</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Each organisation using BeehubHR has full administrative control over its data. Administrators may:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Access, update, or correct employee data as required for HR operations.</li>
                  <li>Hard delete employee records or organisation-level datasets at their discretion, subject to applicable
                    laws.</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.6 Right to Object or Restrict Processing</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Users may contact BeehubHR if they have concerns regarding the processing of their data. Requests to
                  restrict or object to processing will be handled in coordination with the organisation's administrator and
                  in compliance with applicable legal requirements, particularly where processing is based on legitimate
                  interests.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.7 Response Time</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR and the respective organisation will make reasonable efforts to respond to access, correction,
                  or deletion requests within a reasonable period of time, typically within 30 days of receipt, or within any
                  shorter period required by applicable law.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.8 Additional Rights for EEA and UK Users (GDPR/UK GDPR)</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Where the GDPR or UK GDPR applies, individuals may have additional rights, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>The right to data portability, allowing them to receive certain personal data in a structured,
                    commonly used, and machine-readable format and to transmit it to another controller.</li>
                  <li>The right to object to processing based on legitimate interests, on grounds relating to their particular situation.</li>
                  <li>The right to request restriction of processing in certain circumstances.</li>
                  <li>The right to withdraw consent where processing is based on consent (without affecting the lawfulness of processing prior to withdrawal).</li>
                  <li>The right not to be subject to a decision based solely on automated processing, including profiling,
                    which produces legal effects or similarly significant effects; as noted above, BeehubHR does not use
                    such automated decision-making.</li>
                  <li>The right to lodge a complaint with a competent supervisory authority in the EEA or UK.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Requests to exercise these rights may be submitted to <a href="mailto:beehubhr@gmail.com" className="text-blue-600 hover:underline">beehubhr@gmail.com</a> and will be handled in
                  accordance with applicable law.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.9 Additional Rights for California Residents (CCPA/CPRA)</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For residents of California, BeehubHR provides the following rights under the California Consumer
                  Privacy Act (CCPA) as amended by the California Privacy Rights Act (CPRA):
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>
                    <strong>Right to Know:</strong> You may request information about the categories of personal information
                    collected, the purposes for which it is used, and the categories of third parties to whom it is
                    disclosed.
                  </li>
                  <li>
                    <strong>Right to Access:</strong> You may request copies of specific pieces of personal information that we hold
                    about you, subject to verification and applicable exceptions.
                  </li>
                  <li>
                    <strong>Right to Delete:</strong> You may request deletion of personal information, subject to certain exceptions
                    (for example, where data is required for legal or HR purposes).
                  </li>
                  <li>
                    <strong>Right to Correct:</strong> You may request correction of inaccurate personal information.
                  </li>
                  <li>
                    <strong>Right to Non-Discrimination:</strong> You will not be discriminated against for exercising your CCPA/CPRA
                    rights.
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <strong>Do Not Sell or Share My Personal Information:</strong> BeehubHR does not sell or share personal
                  information as "sell" or "share" are defined under the CCPA/CPRA. Accordingly, we do not offer a
                  separate mechanism to opt out of the sale or sharing of personal information. If this changes in the
                  future, this Privacy Policy will be updated and appropriate opt-out mechanisms will be provided.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  California residents may exercise their rights or submit questions by contacting:
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <a href="mailto:beehubhr@gmail.com" className="text-blue-600 hover:underline font-medium">beehubhr@gmail.com</a>
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">9.10 Additional Rights for Users in India (DPDP Act)</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Under the Digital Personal Data Protection Act, 2023, users in India may have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Access personal data processed about them.</li>
                  <li>Request correction or updating of inaccurate or incomplete data.</li>
                  <li>Request erasure of personal data in accordance with applicable law and organisational requirements.</li>
                  <li>Register grievances regarding the processing of personal data.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  BeehubHR aims to address grievances and requests from users in India within 30 days from the date of
                  receipt, in line with DPDP requirements.
                </p>
              </section>

              {/* International Data Transfers */}
              <section id="international-transfers" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. International Data Transfers</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">10.1 Overview</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR is a global platform operated by Remitbee Incorporated, headquartered in Canada. While the
                  Platform is accessible to organisations and users across multiple countries, personal and organisational
                  data processed through BeehubHR is primarily stored and managed on secure cloud servers located in
                  Canada or other jurisdictions with appropriate safeguards.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">10.2 Cross-Border Data Access</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Users and organisations from various regions, including but not limited to Canada, India, Europe, and
                  Ukraine, may access the Platform remotely. Such access may involve the transfer of limited personal data
                  across borders as part of normal Platform usage, such as authentication, communication, and HR-related
                  transactions.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">10.3 Data Protection Standards</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  All data stored and processed by BeehubHR is subject to privacy and data protection standards consistent
                  with applicable laws. We ensure that international data transfers occur with appropriate safeguards,
                  including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Secure and encrypted data transmission using HTTPS (SSL/TLS) protocols.</li>
                  <li>Strict access controls and role-based permissions for authorized personnel only.</li>
                  <li>Contractual and technical measures consistent with global data protection norms, including GDPR-equivalent protections where required.</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">10.4 User Consent for International Access</h3>
                <p className="text-gray-700 leading-relaxed">
                  By using the BeehubHR Platform and services, users and organisations acknowledge and consent that
                  their information may be transferred to and processed in Canada and other jurisdictions, regardless of
                  their country of origin. These transfers are carried out solely for the purpose of providing the HR and
                  payroll services described in this Policy.
                </p>
              </section>

              {/* Updates to This Policy */}
              <section id="policy-updates" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Updates to This Policy</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">11.1 Policy Review and Modification</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  BeehubHR may update or modify this Privacy Policy from time to time to reflect changes in operational
                  practices, legal requirements, or service enhancements. Any revisions will maintain our commitment to
                  protecting user privacy and ensuring transparent data processing.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">11.2 User Notification</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When significant updates are made to this Privacy Policy, BeehubHR will notify users and organisations
                  through appropriate channels, which may include email communications, in-application alerts, or website
                  notifications. Continued use of the Platform following such updates constitutes acknowledgment and
                  acceptance of the revised Policy.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">11.3 Access to the Latest Version</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  The latest version of this Privacy Policy will always be available on the official BeehubHR website at:
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  <a href="https://www.beehubhr.com" className="text-blue-600 hover:underline font-medium" target="_blank" rel="noopener noreferrer">https://www.beehubhr.com</a>
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Users are encouraged to review this Policy periodically to stay informed about how their information is
                  protected and processed.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3 mt-6">11.4 Commitment to Transparency</h3>
                <p className="text-gray-700 leading-relaxed">
                  BeehubHR remains committed to maintaining transparency in all privacy-related matters. Any updates will be made with clear communication and without compromising user data rights or protection
                  standards.
                </p>
              </section>

              {/* Contact Information */}
              <section id="contact" className="mb-12">
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For any questions or concerns regarding this Privacy Policy or the handling of personal data on the
                  BeehubHR Platform, you may contact us at:
                </p>
                <address className="text-gray-700 leading-relaxed not-italic bg-gray-50 p-6 rounded-md border-l-4" style={{ borderLeftColor: '#F07000' }}>
        
                 No. 36/1, 3rd floor, Ceebros Knowledge Tower, Little Mount,<br />
                  Saidapet, Chennai, Tamil Nadu 600015<br />
                  India.
                  <br />
                  Email: <a href="mailto:beehubhr@gmail.com" className="text-blue-600 hover:underline font-medium">beehubhr@gmail.com</a>
                </address>
              </section>
            </main>
          </div>
        </div>

        
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <p className="text-center text-sm text-gray-500">
              © {new Date().getFullYear()} BeehubHR - Remitbee Incorporated. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
  );
};

export default PrivacyPolicy;
