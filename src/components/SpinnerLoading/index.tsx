import { SpinLoading } from 'antd-mobile';

import s from './SpinnerLoading.module.css';

type Props = {
  color: string;
};

function SpinnerLoading({ color = 'primary' }: Props) {
  return (
    <div className={s.spinner_loading}>
      <SpinLoading color={color} />
    </div>
  );
}

export default SpinnerLoading;
