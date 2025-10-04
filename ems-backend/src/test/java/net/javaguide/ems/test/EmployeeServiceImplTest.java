package net.javaguide.ems.test;

import net.javaguide.ems.dto.EmployeeDto;
import net.javaguide.ems.entity.Employee;
import net.javaguide.ems.exception.ResourceNotFoundException;
import net.javaguide.ems.mapper.EmployeeMapper;
import net.javaguide.ems.repository.EmployeeRepository;
import net.javaguide.ems.service.impl.EmployeeServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class EmployeeServiceImplTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @InjectMocks
    private EmployeeServiceImpl employeeService;

    private EmployeeDto employeeDto;
    private Employee employee;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);

        employeeDto = new EmployeeDto();
        employeeDto.setFirstName("John");
        employeeDto.setLastName("Doe");
        employeeDto.setEmail("john.doe@example.com");
        employeeDto.setPosition("Developer");

        employee = EmployeeMapper.mapToEmployee(employeeDto);
        employee.setId(1L);
    }

    @Test
    void givenEmployeeDto_whenCreate_thenReturnEmployeeDto() {
        when(employeeRepository.save(any(Employee.class))).thenReturn(employee);

        EmployeeDto saved = employeeService.createEmployee(employeeDto);

        assertNotNull(saved);
        assertEquals("John", saved.getFirstName());
    }

    @Test
    void givenEmployeeId_whenGetById_thenReturnEmployeeDto() {
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));

        EmployeeDto found = employeeService.getEmployeeById(1L);

        assertNotNull(found);
        assertEquals("Doe", found.getLastName());
    }

    @Test
    void givenInvalidEmployeeId_whenGetById_thenThrowException() {
        when(employeeRepository.findById(2L)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> employeeService.getEmployeeById(2L));
    }

    @Test
    void givenEmployeeDto_whenUpdate_thenReturnUpdatedEmployeeDto() {
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));
        when(employeeRepository.save(any(Employee.class))).thenReturn(employee);

        employeeDto.setPosition("Manager");
        EmployeeDto updated = employeeService.updateEmployee(1L, employeeDto);

        assertEquals("Manager", updated.getPosition());
    }

    @Test
    void givenEmployeeId_whenDelete_thenVerifyRepositoryCalled() {
        when(employeeRepository.findById(1L)).thenReturn(Optional.of(employee));

        employeeService.deleteEmployeeById(1L);

        verify(employeeRepository, times(1)).deleteById(1L);
    }
}
