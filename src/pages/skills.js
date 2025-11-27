import Layout from "@/components/Layout";
import Head from "next/head";
import AnimatedText from "@/components/AnimatedText";
import TransitionEffect from "@/components/TransitionEffect";

export default function SkillsPage() {
  return (
    <>
      <Head>
        <title>Skills | Prajwal Bharti</title>
        <meta
          name="description"
          content="Skills, tools, and technologies used by Prajwal Vithal Bharti for data analytics, data engineering, and business intelligence."
        />
      </Head>
      <TransitionEffect />
      <main
        className={`flex w-full flex-col items-center justify-center dark:text-light`}
      >
        <Layout className="pt-16">
          <AnimatedText
            text="Skills, Tools & Technologies I Use"
            className="mb-16 !text-4xl !leading-tight lg:!text-7xl sm:!text-6xl xs:!text-4xl sm:mb-8"
          />

          <section className="space-y-10 max-w-5xl mx-auto">
            <p className="text-lg font-medium text-dark/80 dark:text-light/80">
              Here&apos;s an overview of the skills, tools, and technologies I use
              in my work as a data analytics professional. These come from my
              MSc in Data Analytics, professional experience, and hands-on
              project work.
            </p>

            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-dark/10 dark:border-light/10 bg-light/60 dark:bg-dark/60 p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">
                  Data Visualization & BI
                </h2>
                <ul className="space-y-3 text-base">
                  <li>
                    <span className="block text-base font-semibold">
                      Power BI
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      DAX, data modelling, interactive dashboards, reusable
                      reporting templates for business intelligence.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Tableau
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Interactive dashboards, parameters, calculated fields, and
                      visual analytics for decision-making.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Excel (Advanced)
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      PivotTables, advanced formulas, data validation, KPI
                      tracking, and structured reports.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Google Sheets
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Collaborative analysis, lightweight reporting, and quick
                      prototyping.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-dark/10 dark:border-light/10 bg-light/60 dark:bg-dark/60 p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">
                  Programming & Databases
                </h2>
                <ul className="space-y-3 text-base">
                  <li>
                    <span className="block text-base font-semibold">SQL</span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Complex joins, window functions, ETL queries, and
                      performance tuning for batch workloads.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Python
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Data extraction, cleaning, analysis workflows, and
                      automation for QA and reporting.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      R Programming
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Regression modelling, trend analysis, statistical
                      analysis, and model diagnostics.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      MongoDB
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Aggregation pipelines, NoSQL data modelling, and
                      analytics on semi‑structured data.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Relational Databases
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      MySQL, PL/SQL, data warehousing concepts, and relational
                      modelling.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      SAP ABAP & SAP HANA
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Data models, CDS views, reporting, and real‑time
                      analytics.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-dark/10 dark:border-light/10 bg-light/60 dark:bg-dark/60 p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">
                  Data Analysis, Quality & ETL
                </h2>
                <ul className="space-y-3 text-base">
                  <li>
                    <span className="block text-base font-semibold">
                      Data Analysis
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      KPI tracking, trend identification, anomaly detection, and
                      exploratory data analysis.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Data Quality & Auditing
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Accuracy checks, audits, RCA, SLA monitoring, and
                      documentation.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Statistical Analysis
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Hypothesis testing, regression, and evaluation metrics
                      like RMSE and confusion matrices.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      ETL & Data Warehousing
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      ETL workflows, warehousing fundamentals, and performance
                      optimization.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-dark/10 dark:border-light/10 bg-light/60 dark:bg-dark/60 p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">
                  Automation & Process Improvement
                </h2>
                <ul className="space-y-3 text-base">
                  <li>
                    <span className="block text-base font-semibold">
                      Workflow Automation
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Automating manual tasks using SQL and Python to reduce
                      recurring effort.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Power Automate
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Basic automation flows and identifying opportunities to
                      streamline processes.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Data Modelling
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Designing robust schemas for analytics and multi‑source
                      data integration.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-2 rounded-2xl border border-dark/10 dark:border-light/10 bg-light/60 dark:bg-dark/60 p-6 shadow-sm">
                <h2 className="text-2xl font-bold mb-4">
                  Collaboration & Soft Skills
                </h2>
                <ul className="space-y-3 text-base">
                  <li>
                    <span className="block text-base font-semibold">
                      Communication & Stakeholder Management
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Translating analytical findings into clear, actionable
                      recommendations.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Problem Solving & Decision Making
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Working under strict SLAs, resolving incidents, and
                      supporting data‑driven decisions.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Coaching & Mentoring
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Knowledge transfer, creating SOPs, and improving
                      onboarding and documentation.
                    </span>
                  </li>
                  <li>
                    <span className="block text-base font-semibold">
                      Adaptability & Teamwork
                    </span>
                    <span className="block text-sm text-dark/70 dark:text-light/70">
                      Collaborating across Production, UAT, and Test
                      environments with cross‑functional teams.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </Layout>
      </main>
    </>
  );
}


