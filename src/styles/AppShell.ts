import styled from "styled-components";

/** Main application layout and shared workspace components. */
export const AppShell = styled.main`
  min-height: 100vh;
  display: flex;

  .sidebar {
    width: 238px;
    flex-shrink: 0;
    border-right: 1px solid ${({ theme }) => theme.color.border};
    padding: 27px 17px 18px;
    display: flex;
    flex-direction: column;
    background: ${({ theme }) => theme.color.surfaceInset};
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 0 10px 43px;
    font:
      800 19px Manrope,
      sans-serif;
    letter-spacing: -0.8px;
    color: ${({ theme }) => theme.color.text};
  }
  .brand-light {
    color: ${({ theme }) => theme.color.textMuted};
    font-weight: 500;
  }
  .brand-mark {
    width: 32px;
    height: 32px;
    border-radius: 10px;
    background: ${({ theme }) => theme.color.feedBorder};
    color: ${({ theme }) => theme.color.positiveStrong};
    display: grid;
    place-items: center;
  }
  .sidebar-label,
  .eyebrow {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 1.25px;
    color: ${({ theme }) => theme.color.textSubtle};
  }
  .sidebar-label {
    padding: 0 11px 12px;
  }
  .nav-item {
    text-decoration: none;
    height: 42px;
    border: 0;
    border-radius: 7px;
    background: transparent;
    color: ${({ theme }) => theme.color.textMuted};
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 12px;
    text-align: left;
  }
  .nav-item.active {
    background: ${({ theme }) => theme.color.surfaceHover};
    color: ${({ theme }) => theme.color.textStrong};
  }
  .sidebar-bottom {
    margin-top: auto;
  }
  .market-status {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 10px 20px;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    margin-bottom: 15px;
  }
  .status-dot {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.positive};
    box-shadow: 0 0 0 3px ${({ theme }) => theme.color.positive};
    flex-shrink: 0;
  }
  .market-status strong,
  .profile strong {
    display: block;
    font-size: 11px;
    font-weight: 600;
  }
  .market-status small,
  .profile small {
    display: block;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
    margin-top: 3px;
  }
  .profile {
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 5px 7px;
    color: ${({ theme }) => theme.color.textSecondary};
  }
  .profile > svg {
    margin-left: auto;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .avatar,
  .top-avatar {
    width: 29px;
    height: 29px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    background: ${({ theme }) => theme.color.borderStrong};
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 11px;
    font-weight: 700;
  }
  .main-content {
    min-width: 0;
    flex: 1;
  }
  .topbar {
    height: 67px;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 42px;
  }
  .breadcrumb {
    font-size: 12px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .breadcrumb span {
    padding: 0 9px;
    color: ${({ theme }) => theme.color.borderStrong};
  }
  .breadcrumb strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-weight: 500;
  }
  .topbar-right {
    display: flex;
    align-items: center;
    gap: 19px;
  }
  .market-pill {
    font-size: 11px;
    color: ${({ theme }) => theme.color.feedText};
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 20px;
    padding: 7px 11px;
  }
  .top-avatar {
    width: 30px;
    height: 30px;
  }
  .page-content {
    max-width: 1180px;
    margin: 0 auto;
    padding: 37px 42px 30px;
  }
  .page-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 27px;
  }
  h1,
  h2,
  h3,
  p {
    margin-top: 0;
  }
  h1 {
    font:
      700 29px Manrope,
      sans-serif;
    letter-spacing: -1.1px;
    margin: 7px 0 5px;
  }
  .page-heading p {
    font-size: 13px;
    color: ${({ theme }) => theme.color.textMuted};
    margin: 0;
  }
  .primary-button,
  .secondary-button,
  .small-button {
    border: 1px solid transparent;
    border-radius: 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 10px 14px;
    font-size: 12px;
    font-weight: 600;
    transition: 0.15s;
  }
  .primary-button {
    background: ${({ theme }) => theme.color.accentStrong};
    color: ${({ theme }) => theme.color.onPrimary};
  }
  .primary-button:hover {
    background: ${({ theme }) => theme.color.accentHover};
  }
  .secondary-button {
    background: ${({ theme }) => theme.color.surfaceHover};
    border-color: ${({ theme }) => theme.color.borderStrong};
    color: ${({ theme }) => theme.color.textSecondary};
  }
  .secondary-button:hover {
    background: ${({ theme }) => theme.color.border};
  }
  .summary-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    margin-bottom: 24px;
  }
  .summary-card {
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
    padding: 16px 18px;
    position: relative;
    min-height: 125px;
  }
  .summary-icon {
    position: absolute;
    right: 16px;
    top: 15px;
    color: ${({ theme }) => theme.color.textMuted};
    background: ${({ theme }) => theme.color.accentSoft};
    border-radius: 7px;
    width: 31px;
    height: 31px;
    display: grid;
    place-items: center;
  }
  .summary-card > span {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .summary-card > strong {
    display: block;
    font:
      700 25px Manrope,
      sans-serif;
    margin-top: 12px;
    letter-spacing: -0.6px;
  }
  .summary-card > strong small {
    font: 500 12px "DM Sans";
    color: ${({ theme }) => theme.color.textSubtle};
  }
  .summary-card p {
    font-size: 10px;
    color: ${({ theme }) => theme.color.textSubtle};
    margin: 5px 0 0;
  }
  .positive {
    color: ${({ theme }) => theme.color.positive} !important;
  }
  .negative {
    color: ${({ theme }) => theme.color.negative} !important;
  }
  .watchlist-panel {
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
    overflow: visible;
  }
  .watchlist-tabs {
    .ant-tabs-nav {
      min-height: 54px;
      margin: 0;
      padding: 0 18px;
    }
    .ant-tabs-nav::before {
      border-bottom-color: ${({ theme }) => theme.color.border};
    }
    .ant-tabs-tab {
      margin: 0 22px 0 0;
      padding: 0 2px;
      color: ${({ theme }) => theme.color.textMuted};
      font-size: 11px;
    }
    .ant-tabs-tab-btn {
      color: inherit;
    }
    .ant-tabs-tab-active .ant-tabs-tab-btn {
      color: ${({ theme }) => theme.color.textStrong};
    }
    .ant-tabs-ink-bar {
      background: ${({ theme }) => theme.color.accent};
    }
  }
  .watchlist-tab-label {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .watchlist-tab-count {
    font-size: 9px;
    background: ${({ theme }) => theme.color.accentSoft};
    padding: 3px 6px;
    border-radius: 10px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .watchlist-toolbar {
    min-height: 75px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 13px 20px;
  }
  .list-title {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .list-title h2 {
    font: 600 16px Manrope;
    margin: 0;
    color: ${({ theme }) => theme.color.text};
  }
  .list-title > span {
    font-size: 10px;
    color: ${({ theme }) => theme.color.textMuted};
    background: ${({ theme }) => theme.color.surfaceHover};
    padding: 4px 7px;
    border-radius: 10px;
  }
  .list-title form {
    display: flex;
    gap: 7px;
  }
  .list-title input {
    background: ${({ theme }) => theme.color.surfaceInset};
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 5px;
    color: ${({ theme }) => theme.color.onPrimary};
    padding: 7px 9px;
    width: 170px;
  }
  .text-action {
    border: 0;
    background: transparent;
    color: ${({ theme }) => theme.color.accent};
    font-size: 11px;
  }
  .toolbar-actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .icon-button {
    width: 33px;
    height: 33px;
    display: grid;
    place-items: center;
    border: 1px solid transparent;
    border-radius: 6px;
    background: transparent;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .icon-button:hover {
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textStrong};
  }
  .table-head {
    height: 34px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border-top: 1px solid ${({ theme }) => theme.color.border};
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: 9px;
    letter-spacing: 0.8px;
    color: ${({ theme }) => theme.color.textSubtle};
    font-weight: 700;
  }
  .watchlist-table-scroll {
    width: 100%;
    overflow-x: auto;
  }
  .watchlist-table {
    width: 100%;
    min-width: 650px;
    table-layout: fixed;
    border-collapse: collapse;
  }
  .watchlist-table .drag-column {
    width: 38px;
  }
  .watchlist-table .instrument-column {
    width: 34%;
  }
  .watchlist-table .price-column {
    width: 22%;
  }
  .watchlist-table .change-column {
    width: 25%;
  }
  .watchlist-table .remove-column {
    width: 42px;
  }
  .watchlist-table th {
    padding: 0 8px;
    text-align: left;
    white-space: nowrap;
  }
  .watchlist-table th:first-child,
  .watchlist-table th:last-child {
    padding: 0;
  }
  .stock-list {
    padding: 0;
  }
  .stock-row {
    min-height: 67px;
    cursor: pointer;
    outline: none;
    transition: background 0.12s;
  }
  .stock-row td {
    padding: 8px;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
    vertical-align: middle;
  }
  .stock-row td:first-child,
  .stock-row td:last-child {
    padding: 0;
    text-align: center;
  }
  .stock-row:last-child td {
    border-bottom: 0;
  }
  .stock-row:hover,
  .stock-row:focus-visible {
    background: ${({ theme }) => theme.color.surfaceHover};
  }
  .drag-handle {
    border: 0;
    background: transparent;
    color: ${({ theme }) => theme.color.textSubtle};
    padding: 5px;
    display: grid;
    place-items: center;
    cursor: grab;
    touch-action: none;
  }
  .drag-handle:active {
    cursor: grabbing;
  }
  .stock-identity {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .stock-identity strong {
    font-size: 12px;
    color: ${({ theme }) => theme.color.textStrong};
    font-weight: 600;
    letter-spacing: 0.15px;
  }
  .stock-identity span {
    font-size: 10px;
    color: ${({ theme }) => theme.color.textFaint};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .quote-cell {
    display: flex;
    flex-direction: column;
    gap: 4px;
    font-variant-numeric: tabular-nums;
  }
  .quote-cell strong {
    font-size: 12px;
    font-weight: 600;
    color: ${({ theme }) => theme.color.textStrong};
  }
  .movement strong {
    font-size: 11px;
  }
  .movement span {
    font-size: 10px;
  }
  .mobile-label {
    display: none;
  }
  .remove-button {
    opacity: 0;
  }
  .stock-row:hover .remove-button,
  .stock-row:focus-within .remove-button {
    opacity: 1;
  }
  .empty-state {
    padding: 55px 20px;
    text-align: center;
  }
  .empty-state-cell {
    padding: 0 !important;
  }
  .empty-icon {
    width: 48px;
    height: 48px;
    border-radius: 13px;
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.accent};
    display: grid;
    place-items: center;
    margin: 0 auto 15px;
  }
  .empty-state h3 {
    font: 600 15px Manrope;
    margin-bottom: 7px;
  }
  .empty-state p {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textMuted};
    margin-bottom: 18px;
  }
  .table-footer {
    height: 43px;
    border-top: 1px solid ${({ theme }) => theme.color.border};
    color: ${({ theme }) => theme.color.textSubtle};
    font-size: 10px;
  }
  .table-footer td {
    padding: 0 20px;
  }
  .table-footer td,
  .table-footer td > span:first-child {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .table-footer td > span:first-child {
    align-items: center;
    gap: 8px;
  }
  .table-footer .status-dot {
    width: 6px;
    height: 6px;
  }
  .page-disclaimer {
    margin: 14px 2px;
    font-size: 10px;
  }
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: ${({ theme }) => theme.color.overlay};
    backdrop-filter: blur(3px);
    display: grid;
    place-items: center;
    padding: 18px;
    z-index: 20;
  }
  .dialog {
    width: min(100%, 420px);
    background: ${({ theme }) => theme.color.surfaceRaised};
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 11px;
    padding: 22px;
    box-shadow: 0 25px 80px ${({ theme }) => theme.color.shadowStrong};
  }
  .dialog-heading {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 20px;
  }
  .dialog-heading h2 {
    font: 700 19px Manrope;
    margin: 6px 0 4px;
  }
  .dialog-heading p {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textMuted};
    margin: 0;
  }
  .dialog-heading .icon-button {
    margin: -5px -7px 0 0;
  }
  .search-box {
    height: 39px;
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    background: ${({ theme }) => theme.color.surfaceInset};
    border-radius: 6px;
    display: flex;
    align-items: center;
    gap: 9px;
    padding: 0 11px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .search-box input {
    flex: 1;
    min-width: 0;
    background: transparent;
    border: 0;
    outline: 0;
    color: ${({ theme }) => theme.color.text};
    font-size: 11px;
  }
  .picker-list {
    max-height: 350px;
    overflow: auto;
    margin: 10px -5px;
  }
  .picker-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 6px;
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
  }
  .small-button {
    padding: 6px 9px;
    font-size: 10px;
  }
  .small-button.primary {
    background: ${({ theme }) => theme.color.borderStrong};
    color: ${({ theme }) => theme.color.textSecondary};
  }
  .small-button.added {
    background: ${({ theme }) => theme.color.positiveSoft};
    color: ${({ theme }) => theme.color.positiveStrong};
  }
  .dialog-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid ${({ theme }) => theme.color.borderStrong};
    padding-top: 14px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 10px;
  }
  .centered {
    text-align: center;
    padding: 20px;
  }
  .muted {
    color: ${({ theme }) => theme.color.textMuted};
  }
  .field-label {
    display: block;
    font-size: 11px;
    color: ${({ theme }) => theme.color.feedText};
    margin: 17px 0 7px;
  }
  .quantity-input {
    width: 100%;
    height: 41px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border: 1px solid ${({ theme }) => theme.color.borderStrong};
    border-radius: 6px;
    color: ${({ theme }) => theme.color.text};
    padding: 0 11px;
    outline: none;
  }
  .quantity-input:focus {
    border-color: ${({ theme }) => theme.color.accent};
  }
  .dialog-actions {
    display: flex;
    justify-content: flex-end;
    gap: 8px;
    margin-top: 20px;
  }
  .side-switch {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    background: ${({ theme }) => theme.color.surfaceInset};
    padding: 5px;
    border-radius: 7px;
  }
  .side-switch button {
    border: 0;
    border-radius: 5px;
    padding: 10px;
    background: transparent;
    color: ${({ theme }) => theme.color.textMuted};
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    font-size: 12px;
    font-weight: 600;
  }
  .side-switch .buy.active {
    background: ${({ theme }) => theme.color.positiveSoft};
    color: ${({ theme }) => theme.color.positiveStrong};
  }
  .side-switch .sell.active {
    background: ${({ theme }) => theme.color.negativeSoft};
    color: ${({ theme }) => theme.color.negativeStrong};
  }
  .ticket-price {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 0;
    border-bottom: 1px solid ${({ theme }) => theme.color.borderStrong};
  }
  .ticket-price span,
  .order-total span {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .ticket-price strong {
    font: 700 19px Manrope;
  }
  .order-total {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 18px;
  }
  .order-total strong {
    font: 700 17px Manrope;
  }
  .disclaimer {
    font-size: 10px;
    color: ${({ theme }) => theme.color.textFaint};
    line-height: 1.5;
  }
  .submit-order {
    width: 100%;
    border: 0;
    border-radius: 6px;
    padding: 12px;
    color: ${({ theme }) => theme.color.onPrimary};
    font-weight: 600;
    font-size: 12px;
    margin-top: 13px;
  }
  .submit-order.buy {
    background: ${({ theme }) => theme.color.feedBorder};
  }
  .submit-order.sell {
    background: ${({ theme }) => theme.color.negative};
  }
  @media (max-width: 850px) {
    .sidebar {
      width: 190px;
    }
    .page-content {
      padding: 28px 22px;
    }
    .topbar {
      padding: 0 22px;
    }
  }
  @media (max-width: 650px) {
    .sidebar {
      display: none;
    }
    .topbar {
      height: 55px;
      padding: 0 16px;
    }
    .page-content {
      padding: 25px 13px;
    }
    .page-heading {
      align-items: flex-start;
      gap: 12px;
    }
    .page-heading h1 {
      font-size: 25px;
    }
    .page-heading > .primary-button {
      font-size: 0;
      padding: 10px;
    }
    .page-heading > .primary-button svg {
      width: 18px;
      height: 18px;
    }
    .summary-grid {
      gap: 7px;
    }
    .summary-card {
      padding: 12px 10px;
      min-height: 110px;
    }
    .summary-card > span {
      font-size: 9px;
    }
    .summary-card > strong {
      font-size: 21px;
    }
    .summary-card p {
      font-size: 9px;
    }
    .summary-icon {
      display: none;
    }
    .watchlist-toolbar {
      padding: 12px;
      align-items: flex-start;
      gap: 10px;
    }
    .list-title {
      flex-wrap: wrap;
    }
    .toolbar-actions .secondary-button {
      font-size: 0;
      padding: 9px;
    }
    .toolbar-actions .secondary-button svg {
      width: 17px;
      height: 17px;
    }
    .watchlist-table {
      min-width: 560px;
    }
    .stock-row {
      min-height: 65px;
    }
    .watchlist-table th,
    .stock-row td {
      padding-right: 5px;
      padding-left: 5px;
    }
    .watchlist-table th {
      font-size: 8px;
    }
    .stock-identity strong,
    .quote-cell strong {
      font-size: 10px;
    }
    .stock-identity span {
      font-size: 9px;
    }
    .movement strong,
    .movement span {
      font-size: 9px;
    }
    .remove-button {
      opacity: 1;
    }
    .table-footer td {
      padding: 0 10px;
      font-size: 9px;
    }
    .table-footer td > span:last-child {
      display: none;
    }
    .watchlist-tabs {
      .ant-tabs-nav {
        padding: 0 10px;
      }
      .ant-tabs-tab {
        margin-right: 14px;
      }
    }
    .market-pill {
      font-size: 0;
      padding: 8px;
    }
    .market-pill .status-dot {
      margin: 0;
    }
    .topbar-right {
      gap: 10px;
    }
  }
  @media (max-width: 390px) {
    .summary-grid {
      grid-template-columns: 1fr 1fr;
    }
    .summary-card:last-child {
      display: none;
    }
    .watchlist-table {
      min-width: 520px;
    }
    .stock-identity span {
      max-width: 100px;
    }
  }
  /* Feature 3 — simulated order execution and portfolio */
  .ticket-account-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 12px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 11px;
  }
  .ticket-account-row strong {
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
  }
  .inline-error {
    margin: 10px 0 0;
    color: ${({ theme }) => theme.color.negativeStrong};
    font-size: 11px;
    line-height: 1.45;
  }
  .quantity-input[aria-invalid="true"] {
    border-color: ${({ theme }) => theme.color.negative};
  }
  .portfolio-balance {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 17px 19px;
    margin: 0 0 16px;
    background: ${({ theme }) => theme.color.surfaceRaised};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
  }
  .portfolio-balance span {
    font-size: 11px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .portfolio-balance strong {
    font: 700 20px Manrope;
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
  }
  .portfolio-panel {
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 9px;
    overflow: hidden;
  }
  .portfolio-table-head,
  .portfolio-row {
    display: grid;
    grid-template-columns: minmax(160px, 1fr) 140px 180px 100px;
    align-items: center;
    gap: 12px;
    padding: 0 20px;
  }
  .portfolio-table-head {
    height: 39px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border-bottom: 1px solid ${({ theme }) => theme.color.border};
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 0.75px;
    color: ${({ theme }) => theme.color.textSubtle};
  }
  .portfolio-row {
    min-height: 62px;
    border-bottom: 1px solid ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.textStrong};
    font-size: 12px;
    font-variant-numeric: tabular-nums;
  }
  .portfolio-row:last-child {
    border-bottom: 0;
  }
  .portfolio-row small {
    display: block;
    margin-top: 5px;
    font-size: 9px;
    color: ${({ theme }) => theme.color.textMuted};
  }
  .portfolio-row .small-button {
    justify-self: start;
  }
  .order-history-head {
    grid-template-columns: minmax(170px, 1fr) 100px 160px 150px;
  }
  .order-history-row {
    grid-template-columns: minmax(170px, 1fr) 100px 160px 150px;
  }
  .confirmation-panel {
    max-width: 560px;
    margin: 28px auto;
    background: ${({ theme }) => theme.color.surface};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 11px;
    padding: 28px;
    text-align: center;
  }
  .confirmation-icon {
    width: 54px;
    height: 54px;
    border-radius: 50%;
    display: grid;
    place-items: center;
    margin: 0 auto 15px;
    background: ${({ theme }) => theme.color.positiveSoft};
    color: ${({ theme }) => theme.color.positiveStrong};
  }
  .confirmation-panel h1 {
    font: 700 23px Manrope;
    margin: 8px 0;
  }
  .confirmation-panel > p {
    font-size: 12px;
    color: ${({ theme }) => theme.color.textMuted};
    margin: 0 0 22px;
  }
  .confirmation-details {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 13px;
    text-align: left;
    padding: 17px;
    background: ${({ theme }) => theme.color.surfaceInset};
    border: 1px solid ${({ theme }) => theme.color.border};
    border-radius: 7px;
    font-size: 11px;
  }
  .confirmation-details span {
    color: ${({ theme }) => theme.color.textMuted};
  }
  .confirmation-details strong {
    text-align: right;
    color: ${({ theme }) => theme.color.textStrong};
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }
  @media (max-width: 650px) {
    .portfolio-table-head,
    .portfolio-row {
      grid-template-columns: minmax(90px, 1fr) 65px 105px 55px;
      padding: 0 10px;
      gap: 6px;
      font-size: 9px;
    }
    .order-history-head,
    .order-history-row {
      grid-template-columns: minmax(110px, 1fr) 50px 95px 95px;
    }
    .portfolio-balance {
      padding: 14px;
    }
    .portfolio-balance strong {
      font-size: 16px;
    }
    .confirmation-panel {
      padding: 20px 14px;
    }
  }
`;
