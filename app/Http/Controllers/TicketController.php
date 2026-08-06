<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Validator;
use Illuminate\Http\Request;
use App\Services\GMSService;
use App\Services\OoredooSmsService;

class TicketController extends Controller
{
    protected $gmsService;
    protected $smsService;

    public function __construct(GMSService $gmsService, OoredooSmsService $smsService){
        $this->gmsService = $gmsService;
        $this->smsService = $smsService;
    }
    public function issue(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'service_code' => 'required',
            'mobile'       => 'required',
        ]);
        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first(),
                'errors'  => $validator->errors(),
            ], 422);
        }
        // $number = str_pad(random_int(100, 999), 4, '0', STR_PAD_LEFT);
        // return response()->json([
        //         'ticket' => [
        //             'number' => $number
        //         ],
        //     ], 201);
        $response = $this->gmsService->issueTicket($request->all());
        if ($response['success']) {
            $ticketNumber = $response['data']['ticketInfo']['TicketStr'];
            $mobile       = '974' . $request->input('mobile');
            $smsResult = $this->smsService->send(
                $mobile,
                "Your queue ticket number is {$ticketNumber}. Thank you for choosing Alrayah."
            );
            return response()->json([
                'ticket' => [
                    'number' => $response['data']['ticketInfo']['TicketStr']
                ],
            ], 201);
        }
        return response()->json([
            'message' => $response['error']['reason'] ?? $response['message'],
            'error'   => $response['error'] ?? null,
        ], 422);
       // $number = str_pad(random_int(100, 999), 4, '0', STR_PAD_LEFT);
       
    }
   
}
