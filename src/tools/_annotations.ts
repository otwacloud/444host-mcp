// One table for every tool: what a client may run without asking, what it must show the person first.
// MCP clients read these hints to auto-approve reads and to warn before a change; this server also uses them to
// ask the person directly (elicitation) before anything destructive or paid — see _register.ts.
// test/annotations.test.* fails when a registered tool is missing here or a name here is not registered.

export interface ToolAnnotation {
  readOnlyHint: boolean;
  destructiveHint?: boolean;
  idempotentHint?: boolean;
  openWorldHint: boolean;
}

/** Reads. */
const RO: ToolAnnotation = { readOnlyHint: true, openWorldHint: false };
/** Reads that ask a third party (a domain registry). */
const RO_WORLD: ToolAnnotation = { readOnlyHint: true, openWorldHint: true };
/** Adds something; nothing existing is replaced or removed. */
const ADD: ToolAnnotation = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
/** Adds something and reaches outside the account (support staff, a remote endpoint, a certificate authority). */
const ADD_WORLD: ToolAnnotation = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: true };
/** Sets a value that is easy to set back; repeating the call changes nothing more. */
const SET: ToolAnnotation = { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false };
/** Replaces or removes something; repeating the call changes nothing more. */
const CHANGE: ToolAnnotation = { readOnlyHint: false, destructiveHint: true, idempotentHint: true, openWorldHint: false };
/** Replaces, removes or interrupts something, and every call does it again. */
const CHANGE_ONCE: ToolAnnotation = { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false };
/** Replaces site files from a repository outside the account. */
const CHANGE_WORLD: ToolAnnotation = { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: true };
/** Spends the account balance (or sets up automatic charging). */
const PAY: ToolAnnotation = { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: false };
/** Spends the account balance at a third party (a domain registry). */
const PAY_WORLD: ToolAnnotation = { readOnlyHint: false, destructiveHint: true, idempotentHint: false, openWorldHint: true };

const of = (a: ToolAnnotation, names: string[]): Record<string, ToolAnnotation> => Object.fromEntries(names.map((n) => [n, a]));

export const TOOL_ANNOTATIONS: Record<string, ToolAnnotation> = {
  ...of(RO, [
    'h444_get_account', 'h444_list_invoices', 'h444_get_invoice', 'h444_get_wallet', 'h444_list_wallet_transactions',
    'h444_list_domains', 'h444_get_domain', 'h444_get_domain_contact', 'h444_list_tld_pricing',
    'h444_list_domain_dns', 'h444_hosting_stats', 'h444_hosting_logs', 'h444_hosting_get_cron',
    'h444_hosting_list_databases', 'h444_hosting_list_backups', 'h444_hosting_list_files', 'h444_hosting_read_file',
    'h444_hosting_list_protected_dirs', 'h444_hosting_waf_status', 'h444_hosting_waf_access',
    'h444_hosting_ssh_access', 'h444_hosting_git_status', 'h444_hosting_git_deploy_key', 'h444_hosting_git_webhook',
    'h444_hosting_visitor_stats', 'h444_list_hosting_domains', 'h444_list_hosting_dns', 'h444_list_app_catalogue',
    'h444_list_hosting_apps', 'h444_list_hosting', 'h444_get_hosting', 'h444_list_mail_domains',
    'h444_list_domain_mailboxes', 'h444_list_domain_aliases', 'h444_list_mailboxes', 'h444_list_products',
    'h444_list_os_templates', 'h444_list_pool_products', 'h444_quote_pool', 'h444_list_pools', 'h444_get_pool',
    'h444_quote_pool_resize', 'h444_list_pool_ips', 'h444_list_vps', 'h444_get_vps', 'h444_get_vps_stats',
    'h444_list_vps_ips', 'h444_list_all_vps_ips', 'h444_get_vps_class_block', 'h444_list_vps_plan_options',
    'h444_list_vps_addons', 'h444_list_tickets', 'h444_get_ticket', 'h444_list_webhook_events', 'h444_list_webhooks',
    'h444_get_webhook', 'h444_list_webhook_deliveries', 'h444_get_hosting_domain_credentials',
    'h444_get_hosting_app_credentials',
  ]),
  ...of(RO_WORLD, [
    'h444_check_domain',
  ]),
  ...of(ADD, [
    'h444_add_domain_dns', 'h444_hosting_add_database', 'h444_hosting_create_backup', 'h444_hosting_make_dir',
    'h444_hosting_enable_git_webhook', 'h444_add_hosting_domain', 'h444_add_hosting_dns', 'h444_install_hosting_app',
    'h444_retry_hosting_app', 'h444_create_mailbox', 'h444_create_alias', 'h444_create_pool_server',
    'h444_create_webhook', 'h444_vps_sso',
  ]),
  ...of(ADD_WORLD, [
    'h444_hosting_request_waf_access', 'h444_hosting_request_ssh_access', 'h444_open_ticket', 'h444_reply_ticket',
    'h444_redeliver_webhook', 'h444_retry_hosting_ssl', 'h444_request_domain_auth_code',
  ]),
  ...of(SET, [
    'h444_rename_vps', 'h444_update_webhook', 'h444_hosting_protect_dir', 'h444_close_ticket',
    'h444_set_domain_contact', 'h444_get_deposit_address', 'h444_unsuspend_hosting',
  ]),
  ...of(CHANGE, [
    'h444_update_domain', 'h444_update_domain_dns', 'h444_delete_domain_dns', 'h444_hosting_set_php',
    'h444_set_hosting_php', 'h444_hosting_set_cron', 'h444_hosting_remove_database', 'h444_hosting_delete_backup',
    'h444_hosting_write_file', 'h444_hosting_delete_file', 'h444_hosting_unprotect_dir',
    'h444_hosting_disable_git_webhook', 'h444_hosting_git_disconnect', 'h444_remove_hosting_domain',
    'h444_update_hosting_dns', 'h444_delete_hosting_dns', 'h444_remove_hosting_app', 'h444_suspend_hosting',
    'h444_terminate_hosting', 'h444_reset_mailbox_password', 'h444_delete_mailbox', 'h444_delete_alias',
    'h444_terminate_pool', 'h444_set_vps_ptr', 'h444_delete_vps_ptr', 'h444_terminate_vps', 'h444_remove_vps_addon',
    'h444_delete_webhook',
  ]),
  ...of(CHANGE_ONCE, [
    'h444_hosting_restore_backup', 'h444_hosting_rename_file', 'h444_power_vps', 'h444_reinstall_vps',
    'h444_reset_vps_password', 'h444_rotate_webhook_secret', 'h444_assign_pool_ips',
  ]),
  ...of(CHANGE_WORLD, [
    'h444_hosting_git_deploy', 'h444_hosting_git_pull',
  ]),
  ...of(PAY, [
    'h444_pay_invoice', 'h444_renew_hosting', 'h444_order_vps', 'h444_order_hosting', 'h444_create_pool',
    'h444_resize_pool', 'h444_renew_vps', 'h444_change_vps_plan', 'h444_purchase_vps_addon',
  ]),
  ...of(PAY_WORLD, [
    'h444_register_domain', 'h444_transfer_domain', 'h444_renew_domain',
  ]),
};

/** Tools that spend the balance — the person is told so when asked to confirm. */
export const MONEY_TOOLS: ReadonlySet<string> = new Set([
  'h444_pay_invoice', 'h444_renew_hosting', 'h444_order_vps', 'h444_order_hosting', 'h444_create_pool',
  'h444_resize_pool', 'h444_renew_vps', 'h444_change_vps_plan', 'h444_purchase_vps_addon', 'h444_register_domain',
  'h444_transfer_domain', 'h444_renew_domain',
]);

/** Tools whose result carries text written by other people or programs (visitors, logs, files, replies from a
 *  remote endpoint, a support conversation). Returned behind a notice and without a structured copy, so an
 *  instruction hidden in that text is never acted on. */
export const UNTRUSTED_TOOLS: ReadonlySet<string> = new Set([
  'h444_hosting_logs', 'h444_hosting_visitor_stats', 'h444_hosting_read_file', 'h444_hosting_list_files',
  'h444_hosting_git_status', 'h444_list_tickets', 'h444_get_ticket', 'h444_list_webhook_deliveries',
]);
