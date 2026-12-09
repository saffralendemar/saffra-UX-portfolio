import { Tag } from '../../../components/ui/Tag';
import shared from '../../../components/case-study/CaseLayout.module.css';

/** tag/phase "AI-assisted" next to an eyebrow heading. */
export default function AiTag() {
  return (
    <ul className={shared.tagList} aria-label="Method">
      <Tag tone="phase">AI-assisted</Tag>
    </ul>
  );
}
