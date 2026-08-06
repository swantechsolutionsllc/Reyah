<?php
namespace App\Services;
use Illuminate\Support\Facades\Http;

class GMSService{

    protected $apiUrl;
    protected $clientName;
    protected $password;
    public function __construct(){
        $this->apiUrl       = config('app.gms_api_url');
        $this->clientName   = config('app.gms_api_client_name');
        $this->password     = config('app.gms_api_password');
    }
    
    public function issueTicket($request){
      //  dd($request);
        $requestObject = [
            "IssueTicketReq" => [
                "IndTp" => [
                    "TpNo" => 1,
                ],
                "IndService" => [
                    "ServiceNo" => $request['service_code'],
                ],
                "Cust" => [
                    "Gender"            => '',
                    "BirthDate"         => '',
                    "MobilePhoneNumber" => str_replace("+","",$request['mobile']),
                    "IndCust"=> [
                            "Nationality"   => '',
                            "EducationLevel"=> '',
                            "IcNumber"      => '',
                            "Name"          => '',
                            "EmailAddr"     => ''
                        ]
                ],
                "WsAuth" => [
                    "WsClientName" => $this->clientName,
                    "Password" => $this->password,
                ],
            ]
        ];

       
        $response = Http::withoutVerifying()->post("{$this->apiUrl}/QMS700i/servlet/my.com.gms.qms.appserver.webtp.CWebTp?apiVersion=2", $requestObject);
        return $this->handleIssueTicketResponse($response);
    }

    public function handleIssueTicketResponse($response){
        $responseArray = json_decode($response->body(), true);
        $status = $responseArray['IssueTicketResp']['Status'] ?? null;
        if ($status === 0) {
            $ticketInfo = $responseArray['IssueTicketResp']['TicketWaiting'] ?? [];
            $tpFieldExList = $responseArray['IssueTicketResp']['TpFieldExList']['TpFieldEx'] ?? [];
            return [
               'success' => true,
                'message' => 'Ticket issued successfully',
                'data' => [
                    'ticketInfo' => $ticketInfo,
                    'additionalInfo' => $tpFieldExList,
                ]
            ];
        } else {
            $errorCode = $responseArray['IssueTicketResp']['ErrorList']['Error']['ErrorCode'] ?? 'Unknown';
            $errorReason = $responseArray['IssueTicketResp']['ErrorList']['Error']['Reason'] ?? 'Unknown error occurred';
            return [
               'success' => false,
                'message' => 'Failed to issue ticket',
                'error' => [
                    'code' => $errorCode,
                    'reason' => $errorReason,
                ]
            ];
        }
    }
    
}
