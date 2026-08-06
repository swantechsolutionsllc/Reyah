<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class OoredooSmsService
{
    protected string $apiUrl;
    protected string $customerId;
    protected string $userName;
    protected string $password;
    protected string $originator;

    public function __construct()
    {
        $this->apiUrl     = config('services.ooredoo.url');
        $this->customerId = config('services.ooredoo.customer_id');
        $this->userName   = config('services.ooredoo.username');
        $this->password   = config('services.ooredoo.password');
        $this->originator = config('services.ooredoo.originator');
    }

    /**
     * Send an SMS via the Ooredoo HTTP_SendSms service.
     *
     * @param string $mobile  Recipient number, e.g. "97412345678" (no leading +)
     * @param string $message SMS text
     * @return array{success: bool, message: string, raw?: string}
     */
    public function send(string $mobile, string $message): array
    {
        $mobile = ltrim($mobile, '+');

        try {
            $response = Http::timeout(15)->get($this->apiUrl, [
                'customerID'     => $this->customerId,
                'userName'       => $this->userName,
                'userPassword'   => $this->password,
                'originator'     => $this->originator,
                'smsText'        => $message,
                'recipientPhone' => $mobile,
                'messageType'    => 'Latin',
                'defDate'        => '',
                'blink'          => 'false',
                'flash'          => 'false',
                'Private'        => 'false',
            ]);

            if (!$response->successful()) {
                Log::warning('Ooredoo SMS HTTP error', [
                    'status' => $response->status(),
                    'body'   => $response->body(),
                ]);

                return [
                    'success' => false,
                    'message' => 'SMS gateway returned an error',
                ];
            }

            $body = trim($response->body());

            Log::info('Ooredoo SMS response', ['body' => $body]);

            if ($this->looksLikeError($body)) {
                return [
                    'success' => false,
                    'message' => 'SMS gateway rejected the request',
                    'raw'     => $body,
                ];
            }

            return [
                'success' => true,
                'message' => 'SMS sent',
                'raw'     => $body,
            ];
        } catch (\Throwable $e) {
            Log::error('Ooredoo SMS exception', ['error' => $e->getMessage()]);

            return [
                'success' => false,
                'message' => 'Could not reach SMS gateway',
            ];
        }
    }

    protected function looksLikeError(string $body): bool
    {
        return str_contains(strtolower($body), 'error')
            || str_contains(strtolower($body), 'fail');
    }
}