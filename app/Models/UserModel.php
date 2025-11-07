<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserModel extends Model
{
    protected $table = 'users';
    protected $fillable = [
        'name',
        'address',
        'landmark',
        'contact_no',
        'email ',
        'password',
        'role',
        'status',
        'department',
        'funds_donated'
    ];

    public function delivery(){
        return $this->hasMany(DeliveryModel::class,'from','name');
    }
}


