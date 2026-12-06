import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: '平台主旨',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        本平台提供关于多意识体（Plurality）、解离性身份障碍（DID）及其他解离现象的客观科普、学术资料与社群生存指南
      </>
    ),
  },
  {
    title: '概念边界',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        多意识体是一个涵盖解离性身份障碍（DID）、其他特定解离障碍（OSDD）以及非病理化多元系统（如Tulpa系统）的光谱。我们梳理多意识体的医学定义、心理学机制以及不同状态之间的科学边界
      </>
    ),
  },
  {
    title: '内容资源',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        提供系统化的信息支持。包含国内外前沿的解离障碍临床文献译介、系统内部协作与情绪管理的实务指南，以及面向家属与社会的科普问答。帮助各位多意识体更好维持日常功能和生活稳定
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
