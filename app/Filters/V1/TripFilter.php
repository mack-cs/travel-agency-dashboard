<?php
namespace App\Filters\V1;


use App\Filters\ApiFilter;
use Illuminate\Http\Request;

class TripFilter extends ApiFilter{
    protected $safeParams = [
        'tripDetail' => ['eq','like']
    ];

    protected $columnMap = [
        'tripDetail' => 'trip_detail'
    ];

    protected $operatorMap = [
        'eq' => '=',
        'lt' => '<',
        'lte' => '<=',
        'gt' => '>',
        'gte' => '>=',
        'like' => 'like'
    ];

}
