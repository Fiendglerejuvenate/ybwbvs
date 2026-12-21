// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
*
* SendAmount
*
*/

import React from 'react';
// import styled from 'styled-components';
import { InputNumber } from 'antd';

function SendAmount({ amount, onChangeAmount, locked }) {
  return (
    <span>
      {'Amount: '}
      <InputNumber
        value={amount}
        min={0}
        step={0.001}
        stringMode
        onChange={(value) => onChangeAmount((value))}
        disabled={locked}
      />
    </span>
  );
}

export default SendAmount;
