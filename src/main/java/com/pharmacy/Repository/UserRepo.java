package com.spring.SecurityEx.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.spring.SecurityEx.Entity.Users;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepo extends JpaRepository<Users,Integer> {



    Users findByUsername(String username);
}
